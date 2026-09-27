from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path


admin.site.site_header = 'Fly Kicks Admin'
admin.site.site_title = 'Fly Kicks Admin'
admin.site.index_title = 'Manage Fly Kicks'

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('catalog.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
