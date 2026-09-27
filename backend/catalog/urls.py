from django.urls import path

from . import views


urlpatterns = [
    path('products/', views.products, name='products'),
    path('products/<uuid:product_id>/', views.product_detail, name='product-detail'),
    path('categories/', views.categories, name='categories'),
    path('brands/', views.brands, name='brands'),
    path('site-settings/', views.site_settings, name='site-settings'),
]
