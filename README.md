# DietWise - Healthy Diet Simulation

DietWise is an educational meal-building simulation. Choose foods and set the amount in grams to compare the food-group mix with approximate adult Pinggang Pinoy plate proportions: half fruits and vegetables, about one-third grains, and about one-sixth protein foods. It also estimates energy, protein, carbohydrate, fat, and fiber from Philippine Food Composition Tables entries. Nutrition values can vary by food variety and preparation; the app does not provide personalized health advice or a clinical assessment.

Features include adjustable gram amounts, plate challenges, an English/Filipino language toggle, and printable or shareable result cards.

## Requirements

- Python
- Django 6.1 (`python -m pip install -r requirements.txt`)

## Run with Django

From the repository root, set the allowed hosts for your computer and phone. Replace `192.168.100.129` if your computer's Wi-Fi IPv4 address changes.

In PowerShell:

```powershell
$env:DJANGO_ALLOWED_HOSTS = "localhost,127.0.0.1,192.168.100.129"
```

Or in Git Bash:

```bash
export DJANGO_ALLOWED_HOSTS="localhost,127.0.0.1,192.168.100.129"
```

The repository-root `manage.py` forwards Django commands to the project folder. Run these from the repository root.

In PowerShell:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py runserver 0.0.0.0:8000
```

In Git Bash:

```bash
./.venv/Scripts/python.exe -m pip install -r requirements.txt
./.venv/Scripts/python.exe manage.py migrate
./.venv/Scripts/python.exe manage.py runserver 0.0.0.0:8000
```

On the computer, open [http://127.0.0.1:8000](http://127.0.0.1:8000). To use it from a phone, open `http://<computer-wi-fi-ip>:8000` while both devices are on the same Wi-Fi. Stop the server with `Ctrl+C`.

The Django homepage serves the DietWise interface. Meal simulation data stays in the browser.

## Run without Django

From the repository root, you can use the Python static file server:

```bash
python main.py
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000) on the computer. On a phone connected to the same Wi-Fi, open `http://<computer-wi-fi-ip>:8000`. The server listens on the local network by default; use `python main.py --host 127.0.0.1` to restrict it to the computer.
