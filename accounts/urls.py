from django.urls import path
from .views import *

urlpatterns = [
    # path('signup/', SignupView.as_view(), name='signup'),
    # path('login/', LoginView.as_view(), name='login'),
    path('logout/', logout_view, name='logout'),
    path('protected/', protected_view, name='protected'),

    path('', home_view, name='home'),
    path('login/', login_view, name='login'),
    path('signup/', signup_view, name='signup'),
    path('about/', about, name='about'),
    path('portfolio/', portfolio, name='portfolio'),
    path('list_property/', list_property, name='list_property'),
    path('contact/', contact, name='contact'),
    path('properties/', properties_view, name='properties'),
    path('dashboard/', dashboard_view, name='dashboard'),
]

