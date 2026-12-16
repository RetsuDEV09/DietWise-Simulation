from django.contrib import admin

from .models import Food


@admin.register(Food)
class FoodAdmin(admin.ModelAdmin):
    list_display = ('name', 'group', 'energy_kcal', 'protein_g', 'carbohydrates_g', 'fat_g', 'fiber_g')
    list_filter = ('group',)
    search_fields = ('id', 'name')
    ordering = ('name',)
