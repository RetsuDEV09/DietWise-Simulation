# Giya sa DietWise Healthy Diet Simulator

## 1. Katuyoan sa sistema

Ang DietWise usa ka educational healthy-diet simulator. Makatabang kini sa pag-usisa sa food-group balance sa usa ka plato ug sa pagrekord sa mga pagkaon aron makita ang nutrition totals kada adlaw ug mga trend sa paglabay sa panahon. Mga estimate ug learning prompt kini; dili clinical assessment o medical advice.

Ang sidebar adunay usa na ka **Nutrition analysis** page. Dinhi makita ang daily diary ug mga report, uban sa meal-balance results sa simulator plate. Ang **Analyze my meal** action moabli niini nga page ug mo-scroll sa plate results.

## 2. Data flow sa sistema

```mermaid
flowchart LR
    A[Meal Simulator sa browser] --> B[Current plate ug balance results]
    B --> C[Nutrition Analysis page]
    D[Food Diary form] --> E[Django JSON API]
    E --> F[(SQLite database)]
    F --> G[Daily totals, targets ug weekly/monthly reports]
    G --> C
```

- **Meal Simulator:** nagpuyo sa browser. Ang kasamtangang plate ug water count gitipigan sa browser storage.
- **Nutrition Analysis:** naggamit sa Django API ug SQLite alang sa food catalog, diary records ug targets.
- Ang food catalog sa database gi-seed sa migration gamit ang kasamtangang per-100 g food-composition values sa simulator. Diary calculations nagbasa sa database.
- Ang diary ug targets gi-associate sa anonymous browser session. Wala pay user accounts o cross-device sync.

## 3. Features

### 3.1 Dashboard ug meal overview

Ang overview mag-update samtang magdugang o mag-usab ka og pagkaon sa simulator. Nagpakita kini sa food weight para sa:

- prutas ug gulay;
- butil ug energy foods;
- protein-rich foods; ug
- balance score sa kasamtangang plate.

Ang plate model naggamit og pananglitan nga Pinggang Pinoy proportions: 50% prutas ug gulay, mga 33% butil, ug mga 17% protein foods. Ang sukod sa score kay bahin sa kabug-aton sa napiling pagkaon, dili sa aktuwal nga luna sa plato.

### 3.2 Meal Simulator

Ang simulator adunay 18 ka pagkaon sa grupo sa prutas, gulay, butil, ug protein-rich foods. Mahimo nimong:

- pangitaon ang pagkaon pinaagi sa search;
- i-filter ang lista sa tanang pagkaon, plants, grains o protein;
- magdugang, mag-usab o mag-reset sa serving size sa gramo;
- makita ang napiling pagkaon sa interactive plate; ug
- tan-awon ang estimated energy, protein, carbohydrates, fat ug fiber.

Ang nutrition estimate gi-scale gikan sa per-100 g value:

```text
nutrient sa serving = nutrient kada 100 g × serving grams ÷ 100
```

Pananglitan: kung ang pagkaon adunay 129 kcal kada 100 g, ang 200 g nga serving mohatag og estimate nga 258 kcal.

### 3.3 Meal-building tools

- **Sample meals:** mopili og usa ka pananglitan nga meal ug i-load kini sa simulator. Mopuli kini sa kasamtangang plate.
- **Food swap:** mopuli og napiling pagkaon og lain nga naa sa samang food group; mapabilin ang serving size.
- **Before-and-after comparison:** i-save ang usa ka plate isip Before, usbon ang plate, ug ikumpara ang food-group shares ug nutrition estimates. Ang kausaban sa food-group share gisukod sa percentage points.

### 3.4 Nutrition Analysis ug Food Diary

Ang diary form nagtugot sa pag-log sa pagkaon, serving size, petsa ug meal type: breakfast, lunch, dinner o snack. Sa matag pagdugang, pag-edit o pagtangtang sa entry, mokuha pag-usab ang dashboard sa datos ug mokwenta pag-usab sa totals.

Ang server mopangita sa food item sa SQLite ug mokwenta sa nutrients base sa grams sa entry. Makapili ka og miaging petsa aron makita ang mga entry ug totals niadtong adlawa.

### 3.5 Daily nutrition summary ug progress

Nagpakita kini sa:

- total calories, calorie target, ug allowance nga nahibilin o sobra;
- total protein, carbohydrates ug fat;
- fiber kung suportado sa datos sa mga pagkaon; ug
- actual amount, target amount ug porsiyento sa target para sa macronutrients.

Ang progress bars kutob sa 100% ang gilapdon bisan molapas ang intake sa target; ang actual amount ug porsiyento magpabilin nga makita sa text.

### 3.6 Tracking targets

Sa unang paggamit, adunay editable starting values nga 2,000 kcal, 50 g protein, 275 g carbohydrates, 78 g fat ug 28 g fiber. Mahimo kini ilisan sa user. Ang targets gitipigan sa database ubos sa browser session sa user. General starting values lang kini, dili medical recommendation o personal clinical calculation.

### 3.7 Fiber ug micronutrients

Ang food model sa database adunay fields para sa calcium, iron, vitamin A, vitamin C, potassium ug sodium. Ang dashboard mopakita lamang sa usa ka nutrient kon kompleto ang maong value para sa mga pagkaon nga gi-log nianang adlawa.

Sa kasamtangang food catalog, adunay fiber values apan walay napun-an nga calcium, iron, vitamin A/C, potassium o sodium values. Busa fiber ra ang makita sa maong panel hangtod ma-update ang food data.

### 3.8 Weekly ug monthly reports

Ang date picker mopili sa adlaw nga basihan sa report. Ang **Week** report naglakip sa Lunes hangtod Domingo nianang semanaha; ang **Month** report naglakip sa tibuok calendar month. Nagpakita kini sa period calories, daily average, ug average kumpara sa daily calorie target.

Ang daily trend chart adunay mga pagpili para sa calories, protein, carbohydrates ug fat. Ang dashed target line nagrepresentar sa katugbang nga daily goal. I-hover ang chart points aron makita ang adlaw ug kantidad.

### 3.9 Nutrition insights

Ang insights mga yano nga prompt nga gikompara sa user-selected targets. Pananglitan, mahimo kining moingon nga ubos pa sa target ang logged protein o labaw na sa target ang carbohydrates. Ang sistema mogamit og simple thresholds sa pag-label niini; dili kini diagnosis o garantiya nga ang user kinahanglang mokaon og dugang o gamay.

### 3.10 Plate balance results

Kini ang kasamtangang simulator-plate analysis nga giapil sa Nutrition Analysis page. Nagpakita kini sa:

- balance score gikan sa 0 hangtod 100;
- actual ug target nga bahin sa matag food group;
- chart sa food-group distribution; ug
- printable ug shareable meal result card.

Ang score nagtandi sa actual food-weight shares batok sa target shares. Dili kini sukod sa kalidad sa panglawas sa tawo. Lahi kini sa daily diary totals: naggamit kini sa kasamtangang plate sa simulator.

### 3.11 Challenges

Ang Challenge mode adunay tulo ka learning goals:

1. makakuha og score nga 80/100 sa food-group balance;
2. mogamit og upat o labaw pang lain-laing pagkaon; o
3. mag-apil og pagkaon gikan sa tanang upat ka food groups.

Ang progress ug completion message mag-update samtang mausab ang simulator plate.

### 3.12 Water tracker

Casual nga ihap kini sa baso sa tubig. Walay target nga gi-impose. Ang ihap gitipigan sa browser storage.

### 3.13 Language, theme ug responsive interface

- **Language:** English ug Filipino toggle para sa existing interface; kadaghanan sa bag-ong Nutrition Analysis labels ug messages English pa.
- **Theme:** Light ug Dark toggle.
- **Navigation:** sidebar mahimong i-collapse sa desktop; adunay menu control sa mobile.
- **Responsive layout:** cards ug forms mo-adjust sa gamay nga screen.

### 3.14 Help & Guide

Ang guide adunay sinugdanang instructions, mga nutrition learning cards ug quick quiz bahin sa plate challenges.

## 4. Mga importanteng kalainan

| Bahin | Gigikanan sa datos | Unsa ang gisukod |
|---|---|---|
| Meal Simulator ug plate results | Kasamtangang plate sa browser | Usa ka meal ug food-group balance |
| Nutrition Analysis diary | Mga diary record sa SQLite | Mga pagkaon nga gi-log kada petsa ug ang ilang daily/weekly/monthly nutrition totals |

Ang duha nagpakita og nutrition values, apan lahi ang ilang coverage: usa ka plate batok sa mga entry sa tibuok adlaw o period.

## 5. Pagpaandar sa app

Sa Windows PowerShell, gikan sa repository root:

```powershell
$env:DJANGO_ALLOWED_HOSTS = "localhost,127.0.0.1,192.168.100.129"
.\.venv\Scripts\python.exe main.py
```

Ang `main.py` mo-apply sa pending migrations ug mo-start sa Django server. Ablihi ang `http://127.0.0.1:8000` sa computer. Para sa mobile nga naa sa parehas nga Wi-Fi, gamita ang Wi-Fi IP sa computer, pananglitan `http://192.168.100.129:8000`. Ilisi ang IP sa bag-ong IPv4 address kon mausab kini.

Ang `python main.py --static` para lamang sa browser-based simulator ug walay Nutrition Analysis API.

## 6. Paagi sa pagsulay sa mga feature

1. Ablihi ang **Meal simulator**, pili og pagkaon ug usba ang grams; tan-awa nga mo-update ang overview ug estimated meal nutrition.
2. Pilia ang **Analyze my meal**; dad-on ka niini sa Nutrition Analysis page ug mo-scroll sa plate results.
3. Sa **Food Diary**, log og pagkaon sa petsa ug meal type; susiha ang daily calories ug macronutrient totals.
4. Usba ang grams sa entry ug pilia ang **Save**; susiha nga nausab ang totals. Sulayi usab ang **Delete**.
5. Usba ang tracking targets ug i-save; susiha ang target, remaining calories ug progress.
6. Palihdi ang petsa ug pili og **Week** o **Month**; usba ang trend metric aron ikumpara ang calories, protein, carbohydrates o fat.
7. Sulayi ang sample meals, food swap, comparison, challenges, water tracker, language toggle ug dark theme.

## 7. Food data, estimates ug advice

Nutrition estimates naggikan sa kasamtangang per-100 g PhilFCT food values ug mahimong mausab sumala sa matang sa pagkaon ug paagi sa pagluto. Ang dashboard motago sa nutrient fields nga walay igo nga data. Ang DietWise learning aid kini, dili kapuli sa propesyonal nga medical o nutrition guidance.
