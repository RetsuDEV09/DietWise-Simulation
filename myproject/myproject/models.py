from django.db import models


class Food(models.Model):
    GROUP_CHOICES = [
        ('fruit', 'Fruits'),
        ('veg', 'Vegetables'),
        ('grain', 'Grains & energy'),
        ('protein', 'Protein-rich foods'),
    ]

    id = models.SlugField(primary_key=True, max_length=40)
    name = models.CharField(max_length=120)
    emoji = models.CharField(max_length=8, blank=True)
    group = models.CharField(max_length=16, choices=GROUP_CHOICES)
    energy_kcal = models.DecimalField(max_digits=9, decimal_places=3, null=True, blank=True)
    protein_g = models.DecimalField(max_digits=9, decimal_places=3, null=True, blank=True)
    carbohydrates_g = models.DecimalField(max_digits=9, decimal_places=3, null=True, blank=True)
    fat_g = models.DecimalField(max_digits=9, decimal_places=3, null=True, blank=True)
    fiber_g = models.DecimalField(max_digits=9, decimal_places=3, null=True, blank=True)
    calcium_mg = models.DecimalField(max_digits=9, decimal_places=3, null=True, blank=True)
    iron_mg = models.DecimalField(max_digits=9, decimal_places=3, null=True, blank=True)
    vitamin_a_ug = models.DecimalField(max_digits=9, decimal_places=3, null=True, blank=True)
    vitamin_c_mg = models.DecimalField(max_digits=9, decimal_places=3, null=True, blank=True)
    potassium_mg = models.DecimalField(max_digits=9, decimal_places=3, null=True, blank=True)
    sodium_mg = models.DecimalField(max_digits=9, decimal_places=3, null=True, blank=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name


class DiaryEntry(models.Model):
    MEAL_CHOICES = [
        ('breakfast', 'Breakfast'),
        ('lunch', 'Lunch'),
        ('dinner', 'Dinner'),
        ('snack', 'Snack'),
    ]

    owner_key = models.CharField(max_length=32, db_index=True)
    food = models.ForeignKey(Food, on_delete=models.PROTECT, related_name='diary_entries')
    grams = models.DecimalField(max_digits=8, decimal_places=2)
    meal = models.CharField(max_length=12, choices=MEAL_CHOICES, default='snack')
    consumed_on = models.DateField(db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['consumed_on', 'created_at', 'id']
        constraints = [
            models.CheckConstraint(condition=models.Q(grams__gt=0), name='diary_entry_grams_positive'),
        ]
        indexes = [models.Index(fields=['owner_key', 'consumed_on'], name='diary_owner_day_idx')]

    def __str__(self):
        return f'{self.food.name} ({self.grams} g) on {self.consumed_on}'


class NutritionTarget(models.Model):
    owner_key = models.CharField(max_length=32, unique=True)
    calories_kcal = models.DecimalField(max_digits=8, decimal_places=1, default=2000)
    protein_g = models.DecimalField(max_digits=8, decimal_places=1, default=50)
    carbohydrates_g = models.DecimalField(max_digits=8, decimal_places=1, default=275)
    fat_g = models.DecimalField(max_digits=8, decimal_places=1, default=78)
    fiber_g = models.DecimalField(max_digits=8, decimal_places=1, default=28)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'Nutrition goals for {self.owner_key[:8]}'
