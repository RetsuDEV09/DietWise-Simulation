from decimal import Decimal

from django.db import migrations, models
import django.db.models.deletion


FOODS = [
    ('banana', 'Banana (lakatan)', '🍌', 'fruit', 126, 1.4, 29.6, .2, 3.3),
    ('papaya', 'Papaya (ripe)', '🍈', 'fruit', 53, .5, 12.1, .3, 1.9),
    ('mango', 'Mango (ripe)', '🥭', 'fruit', 70, .6, 16.4, .2, 1.7),
    ('carrots', 'Carrots (raw)', '🥕', 'veg', 42, 1.1, 8.6, .3, 2.6),
    ('pechay', 'Pechay (boiled)', '🥬', 'veg', 21, 1.7, 2.4, .5, 1.1),
    ('malunggay', 'Malunggay (boiled)', '🌿', 'veg', 63, 3.1, 10.6, .9, 1.7),
    ('squash', 'Squash (boiled)', '🎃', 'veg', 47, .4, 10.8, .2, 1.1),
    ('tomatoes', 'Tomatoes (raw)', '🍅', 'veg', 25, .8, 5.2, .1, .3),
    ('rice', 'White rice (boiled)', '🍚', 'grain', 129, 2.1, 29.7, .2, .4),
    ('corn', 'Yellow corn (boiled)', '🌽', 'grain', 167, 3.3, 35.7, 1.2, 3.7),
    ('oatmeal', 'Oatmeal (cooked in water)', '🥣', 'grain', 60, 1.6, 11, 1.1, 1.4),
    ('sweet-potato', 'White sweet potato (boiled)', '🍠', 'grain', 126, .4, 29.3, .8, 3.9),
    ('bread', 'Brown bread', '🍞', 'grain', 313, 12.1, 64.1, .9, 4.8),
    ('egg', 'Egg (boiled)', '🥚', 'protein', 166, 14, .6, 12, 0),
    ('fish', 'Tilapia', '🐟', 'protein', 107, 18.1, 0, 3.8, 0),
    ('chicken', 'Chicken (boiled white meat)', '🍗', 'protein', 173, 32.9, 0, 4.6, 0),
    ('tofu', 'Soft tofu', '◻️', 'protein', 89, 8.1, 2, 5.4, .4),
    ('monggo', 'Monggo (boiled)', '🫘', 'protein', 155, 11, 27.1, .3, 11.1),
]


def seed_foods(apps, schema_editor):
    Food = apps.get_model('myproject', 'Food')
    Food.objects.using(schema_editor.connection.alias).bulk_create([
        Food(
            id=food_id, name=name, emoji=emoji, group=group,
            energy_kcal=Decimal(str(energy)), protein_g=Decimal(str(protein)),
            carbohydrates_g=Decimal(str(carbohydrates)), fat_g=Decimal(str(fat)),
            fiber_g=Decimal(str(fiber)),
        )
        for food_id, name, emoji, group, energy, protein, carbohydrates, fat, fiber in FOODS
    ])


def remove_seed_foods(apps, schema_editor):
    Food = apps.get_model('myproject', 'Food')
    Food.objects.using(schema_editor.connection.alias).filter(pk__in=[row[0] for row in FOODS]).delete()


class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [
        migrations.CreateModel(
            name='Food',
            fields=[
                ('id', models.SlugField(max_length=40, primary_key=True, serialize=False)),
                ('name', models.CharField(max_length=120)),
                ('emoji', models.CharField(blank=True, max_length=8)),
                ('group', models.CharField(choices=[('fruit', 'Fruits'), ('veg', 'Vegetables'), ('grain', 'Grains & energy'), ('protein', 'Protein-rich foods')], max_length=16)),
                ('energy_kcal', models.DecimalField(blank=True, decimal_places=3, max_digits=9, null=True)),
                ('protein_g', models.DecimalField(blank=True, decimal_places=3, max_digits=9, null=True)),
                ('carbohydrates_g', models.DecimalField(blank=True, decimal_places=3, max_digits=9, null=True)),
                ('fat_g', models.DecimalField(blank=True, decimal_places=3, max_digits=9, null=True)),
                ('fiber_g', models.DecimalField(blank=True, decimal_places=3, max_digits=9, null=True)),
                ('calcium_mg', models.DecimalField(blank=True, decimal_places=3, max_digits=9, null=True)),
                ('iron_mg', models.DecimalField(blank=True, decimal_places=3, max_digits=9, null=True)),
                ('vitamin_a_ug', models.DecimalField(blank=True, decimal_places=3, max_digits=9, null=True)),
                ('vitamin_c_mg', models.DecimalField(blank=True, decimal_places=3, max_digits=9, null=True)),
                ('potassium_mg', models.DecimalField(blank=True, decimal_places=3, max_digits=9, null=True)),
                ('sodium_mg', models.DecimalField(blank=True, decimal_places=3, max_digits=9, null=True)),
            ],
            options={'ordering': ['name']},
        ),
        migrations.CreateModel(
            name='NutritionTarget',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('owner_key', models.CharField(max_length=32, unique=True)),
                ('calories_kcal', models.DecimalField(decimal_places=1, default=2000, max_digits=8)),
                ('protein_g', models.DecimalField(decimal_places=1, default=50, max_digits=8)),
                ('carbohydrates_g', models.DecimalField(decimal_places=1, default=275, max_digits=8)),
                ('fat_g', models.DecimalField(decimal_places=1, default=78, max_digits=8)),
                ('fiber_g', models.DecimalField(decimal_places=1, default=28, max_digits=8)),
                ('updated_at', models.DateTimeField(auto_now=True)),
            ],
        ),
        migrations.CreateModel(
            name='DiaryEntry',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('owner_key', models.CharField(db_index=True, max_length=32)),
                ('grams', models.DecimalField(decimal_places=2, max_digits=8)),
                ('meal', models.CharField(choices=[('breakfast', 'Breakfast'), ('lunch', 'Lunch'), ('dinner', 'Dinner'), ('snack', 'Snack')], default='snack', max_length=12)),
                ('consumed_on', models.DateField(db_index=True)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
                ('updated_at', models.DateTimeField(auto_now=True)),
                ('food', models.ForeignKey(on_delete=django.db.models.deletion.PROTECT, related_name='diary_entries', to='myproject.food')),
            ],
            options={'ordering': ['consumed_on', 'created_at', 'id']},
        ),
        migrations.AddConstraint(
            model_name='diaryentry',
            constraint=models.CheckConstraint(condition=models.Q(('grams__gt', 0)), name='diary_entry_grams_positive'),
        ),
        migrations.AddIndex(
            model_name='diaryentry',
            index=models.Index(fields=['owner_key', 'consumed_on'], name='diary_owner_day_idx'),
        ),
        migrations.RunPython(seed_foods, remove_seed_foods),
    ]
