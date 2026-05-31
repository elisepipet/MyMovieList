from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MovieViewSet, GenreViewSet, ReviewViewSet, StatsViewSet, UserViewSet

# The router automatically creates routes like:
# /api/movies/ (GET for list, POST to add)
# /api/movies/{id}/ (GET for details, DELETE to remove)
router = DefaultRouter()
router.register(r'movies', MovieViewSet, basename='movie')
router.register(r'genres', GenreViewSet, basename='genre')
router.register(r'reviews', ReviewViewSet, basename='review')
router.register(r'stats', StatsViewSet, basename='stats')
router.register(r'user', UserViewSet, basename='user')

urlpatterns = [
    path('', include(router.urls)),
]