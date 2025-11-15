from django.db import models

# Create your models here.

class Products(models.Model):  
    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=200)
    description = models.CharField(max_length=4555) 
    price = models.DecimalField(max_digits=8, decimal_places=2, null=True, blank=True)
    stock = models.PositiveIntegerField(default=0) 
    image = models.ImageField(upload_to='products/', null=True, blank=True)

    


    class Meta:
        db_table = 'products'
        
    def __str__(self):
        return self.name
    

