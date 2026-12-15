"""
URL configuration for myproject project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.conf import settings
from django.urls import path
from django.views.static import serve as serve_static_file

from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('admin/', admin.site.urls),
    # Keep the original HTML asset URLs working in Django's development server.
    path('styles.css', serve_static_file, {
        'path': 'styles.css',
        'document_root': settings.BASE_DIR.parent,
    }),
    path('app.js', serve_static_file, {
        'path': 'app.js',
        'document_root': settings.BASE_DIR.parent,
    }),
]
