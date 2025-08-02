from django.contrib import admin
from django.urls import path, include
from django.shortcuts import render, redirect


#
# def index(request):
#     if not request.user.is_authenticated:
#         return redirect('login')
#     return render(request, 'index.html')

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('accounts.urls')),
]