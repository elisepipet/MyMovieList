from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.db.models import Avg
from django.contrib.auth.models import User
from .models import Movie, Genre, Review
from drf_spectacular.utils import extend_schema
from .serializers import MovieSerializer, GenreSerializer, ReviewSerializer, UserSerializer, SignupSerializer

class MovieViewSet(viewsets.ModelViewSet):
    """
    API to view and manage movies.
    Everyone can read (GET), but authentication is required to modify.
    """
    queryset = Movie.objects.all()
    serializer_class = MovieSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class GenreViewSet(viewsets.ModelViewSet):
    """
    Read-only API for genres.
    """
    queryset = Genre.objects.all()
    serializer_class = GenreSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

class ReviewViewSet(viewsets.ModelViewSet):
    """
    API for reviews (ratings and favorites).
    Users only see and manage their own reviews.
    """
    serializer_class = ReviewSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Filters reviews to return only those of the connected user
        return Review.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # Automatically associates the review with the user making the request
        serializer.save(user=self.request.user)

    @action(detail=False, methods=['get'])
    def favorites(self, request):
        """Custom route: GET /api/reviews/favorites/"""
        favs = self.get_queryset().filter(isfavorite=True)
        serializer = self.get_serializer(favs, many=True)
        return Response(serializer.data)

class StatsViewSet(viewsets.ViewSet):
    """
    API for Dashboard (Staff only).
    Generates global site statistics.
    """
    permission_classes = [permissions.IsAdminUser]

    def list(self, request):
        data = {
            "movies_count": Movie.objects.count(),
            "reviews_count": Review.objects.count(),
            "users_count": User.objects.count(),
            "avg_rating": Review.objects.aggregate(Avg("rating"))["rating__avg"] or 0,
            "top_movies": Review.objects.values("movie__title").annotate(
                avg_rating=Avg("rating")
            ).order_by("-avg_rating")[:5]
        }
        return Response(data)

class UserViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = UserSerializer

    def get_permissions(self):
        if self.action == 'signup':
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    @extend_schema(
        request=SignupSerializer,
        responses={201: UserSerializer}, # We show that we create (201) and respond with basic info
    )
    @action(detail=False, methods=['post'])
    def signup(self, request):
        serializer = SignupSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            # We respond with UserSerializer to avoid returning the password hash
            return Response(UserSerializer(user).data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def get_queryset(self):
        return User.objects.filter(id=self.request.user.id)