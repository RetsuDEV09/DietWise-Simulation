# DietWise - Healthy Diet Simulation

DietWise is an educational meal-building simulation. Choose foods and set the amount in grams to compare the food-group mix with approximate adult Pinggang Pinoy plate proportions: half fruits and vegetables, about one-third grains, and about one-sixth protein foods. It also estimates energy, protein, carbohydrate, fat, and fiber from Philippine Food Composition Tables entries. Nutrition values can vary by food variety and preparation; the app does not provide personalized health advice or a clinical assessment.

Features include adjustable gram amounts, plate challenges, an English/Filipino language toggle, and printable or shareable result cards.

## Requirements

- Python
- Django 6.1 (`python -m pip install -r requirements.txt`)

## Run with Django

From the repository root, enter the Django project folder and prepare its local database:

```bash
cd myproject
python manage.py migrate
python manage.py runserver
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). Stop the server with `Ctrl+C`.

The Django homepage serves the existing DietWise interface. The meal simulation still stores its data in the browser.

## Run without Django

From the repository root, you can also use the original Python static file server:

```bash
python main.py
```

Then open [http://127.0.0.1:8000](http://127.0.0.1:8000).
