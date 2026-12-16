# DietWise - Healthy Diet Simulation

DietWise is an educational meal-building simulation. Choose foods and set the amount in grams to compare the food-group mix with approximate adult Pinggang Pinoy plate proportions: half fruits and vegetables, about one-third grains, and about one-sixth protein foods. It also estimates energy, protein, carbohydrate, fat, and fiber from Philippine Food Composition Tables entries. Nutrition values can vary by food variety and preparation; the app does not provide personalized health advice or a clinical assessment.

Features include adjustable gram amounts, plate challenges, an English/Filipino language toggle, and printable or shareable result cards.

The Nutrition Analysis panel adds a persistent food diary, editable daily tracking targets, nutrient progress, and weekly/monthly reports. Diary records and calculations use the Django SQLite database. Anonymous records are scoped to the current browser session. The existing meal simulator remains browser-based.

For detailed explanations of the system and its features, see the [English system guide](docs/system-guide-en.md) or the [Cebuano system guide](docs/system-guide.md).

## Requirements

- Python
- Django 6.1 (`python -m pip install -r requirements.txt`)

## Run the app with Nutrition Analysis

From the repository root, set the allowed hosts for your computer and phone. Replace `192.168.100.129` if your computer's Wi-Fi IPv4 address changes.

In PowerShell:

```powershell
$env:DJANGO_ALLOWED_HOSTS = "localhost,127.0.0.1,192.168.100.129"
```

Or in Git Bash:

```bash
export DJANGO_ALLOWED_HOSTS="localhost,127.0.0.1,192.168.100.129"
```

From the repository root, install dependencies and start the app. `main.py` applies pending migrations and starts Django, so the dashboard API and page are served together.

In PowerShell:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe main.py
```

In Git Bash:

```bash
./.venv/Scripts/python.exe -m pip install -r requirements.txt
./.venv/Scripts/python.exe main.py
```

On the computer, open [http://127.0.0.1:8000](http://127.0.0.1:8000). To use it from a phone, open `http://<computer-wi-fi-ip>:8000` while both devices are on the same Wi-Fi. Stop the server with `Ctrl+C`.

The Django homepage serves the DietWise interface. Meal simulation data stays in the browser.

On first start, the automatic migration creates the food composition and diary tables and loads the app's existing per-100 g PhilFCT food values. Open **Nutrition analysis** in the sidebar to log foods, change serving sizes, browse earlier dates, and review weekly or monthly nutrient trends. The starting tracking goals are editable and are not medical guidance. The current food data provides energy, protein, carbohydrates, fat, and fiber; other micronutrients appear once values are available in the food database.

## Run the static simulator only

The legacy static server remains available for the browser-only simulator:

```bash
python main.py --static
```

That static mode does not provide the Nutrition Analysis API. The repository-root `manage.py` remains available if you prefer to run Django commands manually.

## Use VS Code Go Live Pro

The workspace includes Go Live Pro settings to serve the front end on port `5500`, start Django in a VS Code terminal, and proxy API requests to `127.0.0.1:8000`. Install the **Go Live Pro** extension, reload the workspace, then click **Go Live**. Wait for Django to finish starting before opening Nutrition analysis. Keep the `Go Live - dietwise-simulation-main` terminal running; press `Ctrl+C` in that terminal when finished. The extension serves the page and forwards API calls; Django still performs the database work. If Go Live Pro chooses a different port because `5500` is occupied, update both origins in `go-live.devCommand` and restart the server.
