from django.shortcuts import render
from rest_framework import viewsets
from .models import Products
from .serializers import ProductsSerializer

# Create your views here.

class ProductsViewSet(viewsets.ModelViewSet):
    queryset = Products.objects.all()
    serializer_class = ProductsSerializer
