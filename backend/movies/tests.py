from django.contrib.auth.models import User
from rest_framework.test import APITestCase
from rest_framework import status
from .models import Movie, Review, Genre
import datetime as dt
from rest_framework_simplejwt.tokens import RefreshToken

class APITests(APITestCase):
    def authenticate(self, user):
        refresh = RefreshToken.for_user(user)
        self.client.credentials(
            HTTP_AUTHORIZATION=f"Bearer {refresh.access_token}"
        )

    def setUp(self):
        self.user = User.objects.create_user(username="user", password="pass123", is_staff = True)

        self.genre = Genre.objects.create(
            name = "Science-Fiction"
        )
        # Create a movie
        self.movie = Movie.objects.create(title= "Inception",
                director= "Christopher Nolan",
                released_year = "2010",
                summary = "A dream thief",
                duration = dt.timedelta(hours=2, minutes=28),
                genre =  self.genre,
                image =  "")

        # Create a review
        self.review = Review.objects.create(
            movie=self.movie,
            user=self.user,
            rating=4,
            isfavorite = True
        )
        

    # 1️⃣ GET movies (public)
    def test_get_movies(self):
        response = self.client.get("/api/movies/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
    def test_get_genres(self):
        response = self.client.get("/api/genres/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_get_reviews_auth(self):
        self.authenticate(self.user)
        response = self.client.get("/api/reviews/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_get_movies_auth(self):
        self.authenticate(self.user)
        response = self.client.get("/api/movies/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
    def test_get_genres_auth(self):
        self.authenticate(self.user)
        response = self.client.get("/api/genres/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
    def test_get_reviews(self):
        self.authenticate(self.user)
        response = self.client.get("/api/stats/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)