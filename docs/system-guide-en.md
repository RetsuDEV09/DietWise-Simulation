# DietWise Healthy Diet Simulator System Guide

## 1. Purpose of the system

DietWise is an educational healthy-diet simulator. It helps users explore the food-group balance of a meal and log foods to review daily nutrition totals and trends over time. Its estimates and learning prompts are not clinical assessments or medical advice.

The sidebar has one **Nutrition analysis** page. It contains the daily diary and reports, along with the simulator plate's meal-balance results. **Analyze my meal** opens this page and scrolls to the plate results.

## 2. System data flow

```mermaid
flowchart LR
    A[Meal Simulator in browser] --> B[Current plate and balance results]
    B --> C[Nutrition Analysis page]
    D[Food Diary form] --> E[Django JSON API]
    E --> F[(SQLite database)]
    F --> G[Daily totals, targets, and weekly/monthly reports]
    G --> C
```

- **Meal Simulator:** runs in the browser. The current plate and water count are saved in browser storage.
- **Nutrition Analysis:** uses the Django API and SQLite for the food catalog, diary records, and targets.
- The database food catalog is seeded by a migration with the simulator's existing per-100 g food-composition values. Diary calculations read values from the database.
- Diary records and targets are associated with an anonymous browser session. The system does not currently have user accounts or cross-device syncing.

## 3. Features

### 3.1 Dashboard and meal overview

The overview updates as foods are added to or changed in the simulator. It shows food weight for:

- fruits and vegetables;
- grains and energy foods;
- protein-rich foods; and
- the current plate's balance score.

The plate model uses example Pinggang Pinoy proportions: 50% fruits and vegetables, about 33% grains, and about 17% protein foods. The score measures the share of selected food weight, not the actual area covered on a plate.

### 3.2 Meal Simulator

The simulator has 18 foods in the fruit, vegetable, grain, and protein-rich groups. Users can:

- search for a food;
- filter the list by all foods, plants, grains, or protein;
- add, change, or reset serving sizes in grams;
- view selected foods on an interactive plate; and
- see estimated energy, protein, carbohydrates, fat, and fiber.

Nutrition estimates are scaled from per-100 g values:

```text
nutrient in a serving = nutrient per 100 g × serving grams ÷ 100
```

For example, if a food has 129 kcal per 100 g, a 200 g serving is estimated at 258 kcal.

### 3.3 Meal-building tools

- **Sample meals:** choose an example meal and load it into the simulator. It replaces the current plate.
- **Food swap:** replace a selected food with another item from the same food group while keeping the serving size.
- **Before-and-after comparison:** save a plate as Before, change it, and compare food-group shares and nutrition estimates. Changes in food-group share are measured in percentage points.

### 3.4 Nutrition Analysis and Food Diary

The diary form lets users log a food, serving size, date, and meal type: breakfast, lunch, dinner, or snack. After an entry is added, edited, or deleted, the dashboard fetches the records again and recalculates the totals.

The server looks up the food item in SQLite and calculates its nutrients from the logged grams. Users can select a previous date to see that day's entries and totals.

### 3.5 Daily nutrition summary and progress

The dashboard shows:

- total calories, the calorie target, and the remaining or exceeded allowance;
- total protein, carbohydrates, and fat;
- fiber when data is available for the logged foods; and
- actual amount, target amount, and percentage achieved for macronutrients.

Progress bars stop at 100% width if intake exceeds the target; the actual amount and percentage remain visible as text.

### 3.6 Tracking targets

On first use, the system provides editable starting values: 2,000 kcal, 50 g protein, 275 g carbohydrates, 78 g fat, and 28 g fiber. Users can change them. Targets are stored in the database under the user's browser session. These are general starting values, not medical recommendations or personalized clinical calculations.

### 3.7 Fiber and micronutrients

The database food model has fields for calcium, iron, vitamin A, vitamin C, potassium, and sodium. The dashboard only shows a nutrient when data is available for every food logged for that day.

The current food catalog has fiber values but does not yet contain values for calcium, iron, vitamins A or C, potassium, or sodium. Fiber is therefore the only one currently available in that panel.

### 3.8 Weekly and monthly reports

The date picker selects the day used to determine the report period. The **Week** report covers Monday through Sunday of that week; **Month** covers the full calendar month. Reports show period calories, the daily average, and the average compared with the daily calorie target.

The daily trend chart can display calories, protein, carbohydrates, or fat. Its dashed target line represents the matching daily goal. Hover over chart points to see the date and amount.

### 3.9 Nutrition insights

Insights are simple prompts comparing logged intake with user-selected targets. For example, the system may say that logged protein is still below the target or that carbohydrates are above it. These prompts use simple thresholds; they are not diagnoses or guaranteed instructions to eat more or less.

### 3.10 Plate balance results

This is the simulator plate analysis, now included in the Nutrition Analysis page. It shows:

- a balance score from 0 to 100;
- actual and target shares for each food group;
- a food-group distribution chart; and
- a printable and shareable meal result card.

The score compares actual food-weight shares with target shares. It does not measure a person's health. These results come from the current simulator plate and are separate from the daily diary totals.

### 3.11 Challenges

Challenge mode has three learning goals:

1. reach a food-group balance score of 80/100;
2. use four or more different foods; or
3. include foods from all four food groups.

Progress and completion messages update as the simulator plate changes.

### 3.12 Water tracker

This is a casual count of glasses of water. It does not impose a target. The count is saved in browser storage.

### 3.13 Language, theme, and responsive interface

- **Language:** English and Filipino toggle for the existing interface; most new Nutrition Analysis labels and messages are currently in English.
- **Theme:** Light and Dark toggle.
- **Navigation:** the sidebar can be collapsed on desktop and has a menu control on mobile.
- **Responsive layout:** cards and forms adjust to smaller screens.

### 3.14 Help & Guide

The guide contains getting-started instructions, nutrition learning cards, and a quick quiz about the plate challenges.

## 4. Important differences

| Area | Data source | What it measures |
|---|---|---|
| Meal Simulator and plate results | Current plate in the browser | One meal and its food-group balance |
| Nutrition Analysis diary | Diary records in SQLite | Foods logged by date and their daily/weekly/monthly nutrition totals |

Both show nutrition values, but cover different things: one simulator plate versus the foods logged throughout a day or report period.

## 5. Running the app

In Windows PowerShell, from the repository root:

```powershell
$env:DJANGO_ALLOWED_HOSTS = "localhost,127.0.0.1,192.168.100.129"
.\.venv\Scripts\python.exe main.py
```

`main.py` applies pending migrations and starts the Django server. Open `http://127.0.0.1:8000` on the computer. For a mobile device on the same Wi-Fi, use the computer's Wi-Fi IP, for example `http://192.168.100.129:8000`. Replace the IP if it changes.

`python main.py --static` runs only the browser-based simulator and does not provide the Nutrition Analysis API.

## 6. How to try the features

1. Open **Meal simulator**, choose foods, and change the grams. Check that the overview and estimated meal nutrition update.
2. Select **Analyze my meal**. The app opens Nutrition Analysis and scrolls to the plate results.
3. In **Food Diary**, log a food for a date and meal type. Check the daily calorie and macronutrient totals.
4. Change the entry's serving size and select **Save**. Check that the totals change. You can also try **Delete**.
5. Change the tracking targets and save them. Check the target, remaining calories, and progress.
6. Change the date and select **Week** or **Month**. Change the trend metric to compare calories, protein, carbohydrates, or fat.
7. Try sample meals, food swaps, comparisons, challenges, the water tracker, language toggle, and dark theme.

## 7. Food data, estimates, and advice

Nutrition estimates use the current per-100 g PhilFCT food values and can vary by food variety and preparation. The dashboard hides nutrient fields without sufficient data. DietWise is a learning aid and does not replace professional medical or nutrition guidance.
