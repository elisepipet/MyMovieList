
# Import Django's model base class and User model for authentication
from django.db import models
from django.contrib.auth.models import User

# Model representing a movie genre
class Genre(models.Model):
    # Name of the genre, limited to 100 characters
    name = models.CharField(max_length=100)
    # String representation of the genre object
    def __str__(self):
        return self.name

# Model representing a movie with its details
class Movie(models.Model):
    # Title of the movie, up to 200 characters
    title = models.CharField(max_length=200)
    # Director's name, up to 200 characters
    director = models.CharField(max_length=200)
    # Year the movie was released
    released_year = models.IntegerField()
    # Plot summary of the movie
    summary = models.TextField()
    # Duration of the movie
    duration = models.DurationField()
    # Foreign key to Genre, deletes movie if genre is deleted
    genre = models.ForeignKey(Genre,on_delete=models.CASCADE)
    # URL or path to the movie's image
    image = models.CharField(max_length=200)
    # String representation of the movie object
    def __str__(self):
        return self.title

# Model representing a user's review of a movie
class Review(models.Model):
    # Foreign key to User, deletes review if user is deleted
    user = models.ForeignKey(User,on_delete=models.CASCADE)
    # Foreign key to Movie, deletes review if movie is deleted
    movie = models.ForeignKey(Movie,on_delete=models.CASCADE)
    # Boolean indicating if the movie is favorited by the user
    isfavorite = models.BooleanField(verbose_name="Favorite ?")
    # Rating given by the user, choices from 1 to 5
    rating = models.IntegerField(choices=[(1, '1'), (2, '2'), (3, '3'), (4, '4'), (5, '5')])

    # Meta class to ensure each user can have only one review per movie
    class Meta:
        unique_together=("user","movie")

# Model for extending the User model with additional profile information
class UserProfile(models.Model):
    # One-to-one relationship with User, deletes profile if user is deleted
    user=models.OneToOneField(User,on_delete=models.CASCADE)
    # Optional bio text for the user
    bio=models.TextField(blank=True)

    # String representation of the user profile
    def __str__(self):
        return self.user.username