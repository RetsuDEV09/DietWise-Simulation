import json
import uuid
from datetime import date, timedelta
from decimal import Decimal, InvalidOperation

from django.http import JsonResponse
from django.shortcuts import render
from django.utils import timezone
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET, require_http_methods

from .models import DiaryEntry, Food, NutritionTarget


@ensure_csrf_cookie
def home(request):
    """Render the existing DietWise interface as the Django homepage."""
    return render(request, "index.html")


NUTRIENT_FIELDS = {
    'calories': ('energy_kcal', 'kcal'),
    'protein': ('protein_g', 'g'),
    'carbohydrates': ('carbohydrates_g', 'g'),
    'fat': ('fat_g', 'g'),
    'fiber': ('fiber_g', 'g'),
    'calcium': ('calcium_mg', 'mg'),
    'iron': ('iron_mg', 'mg'),
    'vitamin_a': ('vitamin_a_ug', 'µg'),
    'vitamin_c': ('vitamin_c_mg', 'mg'),
    'potassium': ('potassium_mg', 'mg'),
    'sodium': ('sodium_mg', 'mg'),
}
DEFAULT_TARGETS = {
    'calories_kcal': Decimal('2000'), 'protein_g': Decimal('50'),
    'carbohydrates_g': Decimal('275'), 'fat_g': Decimal('78'), 'fiber_g': Decimal('28'),
}
MAX_ENTRY_GRAMS = Decimal('5000')
MEALS = {value for value, _label in DiaryEntry.MEAL_CHOICES}


def _owner_key(request):
    """Give each anonymous browser session a private diary namespace."""
    owner_key = request.session.get('nutrition_owner_key')
    if not owner_key:
        owner_key = uuid.uuid4().hex
        request.session['nutrition_owner_key'] = owner_key
    return owner_key


def _json_body(request):
    try:
        return json.loads(request.body or '{}')
    except (json.JSONDecodeError, UnicodeDecodeError):
        raise ValueError('Request body must be valid JSON.')


def _parse_date(value, field_name='date'):
    try:
        return date.fromisoformat(value)
    except (TypeError, ValueError):
        raise ValueError(f'{field_name} must use YYYY-MM-DD format.')


def _food_json(food):
    return {
        'id': food.pk, 'name': food.name, 'emoji': food.emoji,
        'group': food.group, 'groupName': food.get_group_display(),
        'nutrition': {
            key: float(getattr(food, field)) if getattr(food, field) is not None else None
            for key, (field, _unit) in NUTRIENT_FIELDS.items()
        },
    }


def _targets_for(owner_key):
    target, _created = NutritionTarget.objects.get_or_create(
        owner_key=owner_key, defaults=DEFAULT_TARGETS,
    )
    return target


def _entry_nutrients(entry):
    factor = entry.grams / Decimal('100')
    return {
        key: (getattr(entry.food, field) * factor if getattr(entry.food, field) is not None else None)
        for key, (field, _unit) in NUTRIENT_FIELDS.items()
    }


def _summarize(entries):
    totals = {key: Decimal('0') for key in NUTRIENT_FIELDS}
    available = {key: False for key in NUTRIENT_FIELDS}
    for entry in entries:
        for key, amount in _entry_nutrients(entry).items():
            if amount is not None:
                totals[key] += amount
                available[key] = True
    return {key: (float(value) if available[key] else None) for key, value in totals.items()}


def _entry_json(entry):
    nutrients = _entry_nutrients(entry)
    return {
        'id': entry.pk, 'food_id': entry.food_id, 'food_name': entry.food.name,
        'emoji': entry.food.emoji, 'grams': float(entry.grams),
        'meal': entry.meal, 'meal_label': entry.get_meal_display(),
        'date': entry.consumed_on.isoformat(),
        'calories': float(nutrients['calories'] or 0),
        'protein': float(nutrients['protein'] or 0),
        'carbohydrates': float(nutrients['carbohydrates'] or 0),
        'fat': float(nutrients['fat'] or 0),
    }


def _range_dates(selected, period):
    if period == 'week':
        start = selected - timedelta(days=selected.weekday())
        return start, start + timedelta(days=6)
    if period == 'month':
        start = selected.replace(day=1)
        next_month = (start.replace(day=28) + timedelta(days=4)).replace(day=1)
        return start, next_month - timedelta(days=1)
    return selected, selected


def _error(message, status=400):
    return JsonResponse({'error': message}, status=status)


@require_GET
@ensure_csrf_cookie
def nutrition_dashboard(request):
    owner_key = _owner_key(request)
    try:
        selected = _parse_date(request.GET.get('date', timezone.localdate().isoformat()))
    except ValueError as error:
        return _error(str(error))
    period = request.GET.get('period', 'week')
    if period not in {'week', 'month'}:
        return _error('period must be week or month.')

    target = _targets_for(owner_key)
    start, end = _range_dates(selected, period)
    period_entries = list(
        DiaryEntry.objects.filter(owner_key=owner_key, consumed_on__range=(start, end))
        .select_related('food').order_by('consumed_on', 'created_at', 'id')
    )
    day_entries = [entry for entry in period_entries if entry.consumed_on == selected]
    daily_targets = {
        'calories': float(target.calories_kcal), 'protein': float(target.protein_g),
        'carbohydrates': float(target.carbohydrates_g), 'fat': float(target.fat_g),
        'fiber': float(target.fiber_g),
    }
    trend = []
    day = start
    while day <= end:
        day_log = [entry for entry in period_entries if entry.consumed_on == day]
        totals = _summarize(day_log)
        trend.append({
            'date': day.isoformat(),
            'recorded': bool(day_log),
            'calories': totals['calories'] if day_log else None,
            'protein': totals['protein'] if day_log else None,
            'carbohydrates': totals['carbohydrates'] if day_log else None,
            'fat': totals['fat'] if day_log else None,
        })
        day += timedelta(days=1)

    # Avoid implying a nutrient total is complete when one of the logged foods
    # has no database value for that nutrient. On an empty day, expose nutrients
    # that are present in at least one food in the catalog.
    supported_nutrients = []
    for key, (field, _unit) in NUTRIENT_FIELDS.items():
        if day_entries:
            is_supported = all(getattr(entry.food, field) is not None for entry in day_entries)
        else:
            is_supported = Food.objects.filter(**{f'{field}__isnull': False}).exists()
        if is_supported:
            supported_nutrients.append(key)

    return JsonResponse({
        'date': selected.isoformat(), 'period': period, 'period_start': start.isoformat(),
        'period_end': end.isoformat(), 'targets': daily_targets,
        'daily': _summarize(day_entries),
        'period_totals': _summarize(period_entries), 'trend': trend,
        'entries': [_entry_json(entry) for entry in day_entries],
        'foods': [_food_json(food) for food in Food.objects.order_by('name')],
        'supported_nutrients': supported_nutrients,
    })


@require_http_methods(['POST'])
def nutrition_entries(request):
    try:
        data = _json_body(request)
        food_id = str(data.get('food_id', '')).strip()
        food = Food.objects.get(pk=food_id)
        grams = Decimal(str(data.get('grams', '')))
        if not grams.is_finite() or grams <= 0 or grams > MAX_ENTRY_GRAMS:
            return _error('Serving size must be greater than 0 and no more than 5000 grams.')
        meal = str(data.get('meal', 'snack')).strip().lower()
        if meal not in MEALS:
            return _error('Choose breakfast, lunch, dinner, or snack.')
        consumed_on = _parse_date(data.get('date', timezone.localdate().isoformat()))
        entry = DiaryEntry.objects.create(
            owner_key=_owner_key(request), food=food, grams=grams,
            meal=meal, consumed_on=consumed_on,
        )
        return JsonResponse({'entry': _entry_json(entry)}, status=201)
    except Food.DoesNotExist:
        return _error('Choose a food from the available food list.')
    except (ValueError, InvalidOperation, TypeError) as error:
        return _error(str(error) or 'Check the food, serving size, meal, and date.')


@require_http_methods(['PATCH', 'DELETE'])
def nutrition_entry_detail(request, entry_id):
    entry = DiaryEntry.objects.filter(owner_key=_owner_key(request), pk=entry_id).select_related('food').first()
    if entry is None:
        return _error('This diary entry was not found.', 404)
    if request.method == 'DELETE':
        entry.delete()
        return JsonResponse({'deleted': True})
    try:
        data = _json_body(request)
        if 'grams' in data:
            grams = Decimal(str(data['grams']))
            if not grams.is_finite() or grams <= 0 or grams > MAX_ENTRY_GRAMS:
                return _error('Serving size must be greater than 0 and no more than 5000 grams.')
            entry.grams = grams
        if 'meal' in data:
            meal = str(data['meal']).strip().lower()
            if meal not in MEALS:
                return _error('Choose breakfast, lunch, dinner, or snack.')
            entry.meal = meal
        if 'date' in data:
            entry.consumed_on = _parse_date(data['date'])
        entry.save(update_fields=['grams', 'meal', 'consumed_on', 'updated_at'])
        return JsonResponse({'entry': _entry_json(entry)})
    except (ValueError, InvalidOperation, TypeError) as error:
        return _error(str(error) or 'Check the serving size, meal, and date.')


@require_http_methods(['PATCH'])
def nutrition_targets(request):
    try:
        data = _json_body(request)
        specifications = {
            'calories': ('calories_kcal', Decimal('500'), Decimal('10000')),
            'protein': ('protein_g', Decimal('1'), Decimal('1000')),
            'carbohydrates': ('carbohydrates_g', Decimal('1'), Decimal('1500')),
            'fat': ('fat_g', Decimal('1'), Decimal('1000')),
            'fiber': ('fiber_g', Decimal('1'), Decimal('300')),
        }
        target = _targets_for(_owner_key(request))
        for key, (field, minimum, maximum) in specifications.items():
            amount = Decimal(str(data.get(key, '')))
            if not amount.is_finite() or amount < minimum or amount > maximum:
                return _error(f'{key} target must be between {minimum} and {maximum}.')
            setattr(target, field, amount)
        target.save()
        return JsonResponse({'targets': {
            'calories': float(target.calories_kcal), 'protein': float(target.protein_g),
            'carbohydrates': float(target.carbohydrates_g), 'fat': float(target.fat_g),
            'fiber': float(target.fiber_g),
        }})
    except (ValueError, InvalidOperation, TypeError) as error:
        return _error(str(error) or 'Enter a valid number for each nutrition target.')
