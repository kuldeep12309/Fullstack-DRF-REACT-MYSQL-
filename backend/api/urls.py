from rest_framework import routers
from django.urls import path,include
from .views import ProductsViewSet

router = routers.DefaultRouter()
router.register(r'product', ProductsViewSet)

# Wire up our API using automatic URL routing.
# Additionally, we include login URLs for the browsable API.
urlpatterns = [
    path('', include(router.urls)),
    
]