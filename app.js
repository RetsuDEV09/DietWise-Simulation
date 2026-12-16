const foods = [
  // Nutrients are per 100 g edible portion from matching PhilFCT entries.
  { id: 'banana', name: 'Banana (lakatan)', emoji: '🍌', group: 'fruit', groupName: 'Fruits', nutrition: { energy: 126, protein: 1.4, fat: 0.2, carbs: 29.6, fiber: 3.3 } },
  { id: 'papaya', name: 'Papaya (ripe)', emoji: '🍈', group: 'fruit', groupName: 'Fruits', nutrition: { energy: 53, protein: 0.5, fat: 0.3, carbs: 12.1, fiber: 1.9 } },
  { id: 'mango', name: 'Mango (ripe)', emoji: '🥭', group: 'fruit', groupName: 'Fruits', nutrition: { energy: 70, protein: 0.6, fat: 0.2, carbs: 16.4, fiber: 1.7 } },
  { id: 'carrots', name: 'Carrots (raw)', emoji: '🥕', group: 'veg', groupName: 'Vegetables', nutrition: { energy: 42, protein: 1.1, fat: 0.3, carbs: 8.6, fiber: 2.6 } },
  { id: 'pechay', name: 'Pechay (boiled)', emoji: '🥬', group: 'veg', groupName: 'Vegetables', nutrition: { energy: 21, protein: 1.7, fat: 0.5, carbs: 2.4, fiber: 1.1 } },
  { id: 'malunggay', name: 'Malunggay (boiled)', emoji: '🌿', group: 'veg', groupName: 'Vegetables', nutrition: { energy: 63, protein: 3.1, fat: 0.9, carbs: 10.6, fiber: 1.7 } },
  { id: 'squash', name: 'Squash (boiled)', emoji: '🎃', group: 'veg', groupName: 'Vegetables', nutrition: { energy: 47, protein: 0.4, fat: 0.2, carbs: 10.8, fiber: 1.1 } },
  { id: 'tomatoes', name: 'Tomatoes (raw)', emoji: '🍅', group: 'veg', groupName: 'Vegetables', nutrition: { energy: 25, protein: 0.8, fat: 0.1, carbs: 5.2, fiber: 0.3 } },
  { id: 'rice', name: 'White rice (boiled)', emoji: '🍚', group: 'grain', groupName: 'Grains & energy', nutrition: { energy: 129, protein: 2.1, fat: 0.2, carbs: 29.7, fiber: 0.4 } },
  { id: 'corn', name: 'Yellow corn (boiled)', emoji: '🌽', group: 'grain', groupName: 'Grains & energy', nutrition: { energy: 167, protein: 3.3, fat: 1.2, carbs: 35.7, fiber: 3.7 } },
  { id: 'oatmeal', name: 'Oatmeal (cooked in water)', emoji: '🥣', group: 'grain', groupName: 'Grains & energy', nutrition: { energy: 60, protein: 1.6, fat: 1.1, carbs: 11, fiber: 1.4 } },
  { id: 'sweet-potato', name: 'White sweet potato (boiled)', emoji: '🍠', group: 'grain', groupName: 'Grains & energy', nutrition: { energy: 126, protein: 0.4, fat: 0.8, carbs: 29.3, fiber: 3.9 } },
  { id: 'bread', name: 'Brown bread', emoji: '🍞', group: 'grain', groupName: 'Grains & energy', nutrition: { energy: 313, protein: 12.1, fat: 0.9, carbs: 64.1, fiber: 4.8 } },
  { id: 'egg', name: 'Egg (boiled)', emoji: '🥚', group: 'protein', groupName: 'Protein-rich foods', nutrition: { energy: 166, protein: 14, fat: 12, carbs: 0.6, fiber: 0 } },
  { id: 'fish', name: 'Tilapia', emoji: '🐟', group: 'protein', groupName: 'Protein-rich foods', nutrition: { energy: 107, protein: 18.1, fat: 3.8, carbs: 0, fiber: 0 } },
  { id: 'chicken', name: 'Chicken (boiled white meat)', emoji: '🍗', group: 'protein', groupName: 'Protein-rich foods', nutrition: { energy: 173, protein: 32.9, fat: 4.6, carbs: 0, fiber: 0 } },
  { id: 'tofu', name: 'Soft tofu', emoji: '◻️', group: 'protein', groupName: 'Protein-rich foods', nutrition: { energy: 89, protein: 8.1, fat: 5.4, carbs: 2, fiber: 0.4 } },
  { id: 'monggo', name: 'Monggo (boiled)', emoji: '🫘', group: 'protein', groupName: 'Protein-rich foods', nutrition: { energy: 155, protein: 11, fat: 0.3, carbs: 27.1, fiber: 11.1 } }
];

const groups = [
  { id: 'veg', name: 'Vegetables', short: 'Vegetables', target: 33.3, color: '#6b9b73' },
  { id: 'fruit', name: 'Fruits', short: 'Fruit', target: 16.7, color: '#91ad65' },
  { id: 'grain', name: 'Grains & energy', short: 'Grains', target: 33.3, color: '#d0ad5c' },
  { id: 'protein', name: 'Protein-rich foods', short: 'Protein', target: 16.7, color: '#d78774' }
];

const sampleMeals = [
  { id: 'balanced', name: 'Balanced starter', portions: { carrots: 100, banana: 50, rice: 100, fish: 50 } },
  { id: 'plant-forward', name: 'Plant-forward plate', portions: { pechay: 70, squash: 50, papaya: 50, rice: 80, monggo: 50 } },
  { id: 'grain-heavy', name: 'Grain-heavy plate', portions: { rice: 150, corn: 50, chicken: 50, papaya: 50 } }
];

const filipinoTranslations = {
  'healthy diet simulator': 'simulator ng masustansyang pagkain',
  'WORKSPACE': 'LUGAR NG GAWAIN',
  'Main navigation': 'Pangunahing menu',
  'Dashboard': 'Pangunahing pahina',
  'Meal simulator': 'Simulator ng pagkain',
  'Results': 'Mga resulta',
  'Challenge mode': 'Mga hamon',
  'Help & guide': 'Tulong at gabay',
  'Collapse': 'Paliitin',
  'Expand': 'Palawakin',
  'Open navigation': 'Buksan ang menu',
  'Close navigation': 'Isara ang menu',
  'Small choices add up.': 'Maliliit na pagpili, malaking epekto.',
  'Explore how different foods come together in a balanced meal.': 'Tuklasin kung paano nabubuo ang balanseng pagkain mula sa iba-ibang sangkap.',
  'Educational simulation': 'Simulation para sa pagkatuto',
  'Workspace': 'Lugar ng gawain',
  'Simulation ready': 'Handa na ang simulation',
  'Dark': 'Madilim',
  'Light': 'Maliwanag',
  'Switch to dark theme': 'Lumipat sa madilim na tema',
  'Switch to light theme': 'Lumipat sa maliwanag na tema',
  'Dark theme': 'Madilim na tema',
  'YOUR PLATE, YOUR WAY': 'PLATO MO, SARILI MONG PARAAN',
  'A little balance': 'Kaunting balanse',
  'goes a long way.': 'malaking tulong ito.',
  'Build a meal, explore your food groups, and see how small choices can add up to a nourishing plate.': 'Bumuo ng pagkain, tuklasin ang mga grupo ng pagkain, at tingnan kung paano nakatutulong ang maliliit na pagpili sa masustansyang plato.',
  'Start a simulation': 'Magsimula ng simulation',
  'fresh & colorful': 'sariwa at makulay',
  'a plate in balance': 'balanseng plato',
  'AT A GLANCE': 'SA ISANG TINGIN',
  'Your meal overview': 'Buod ng iyong pagkain',
  'Updates as you build': 'Nagbabago habang bumubuo ka',
  'Fruits & vegetables': 'Prutas at gulay',
  'Target': 'Target',
  'Grains & energy': 'Mga butil at enerhiya',
  'Protein-rich foods': 'Mga pagkaing may protina',
  'MEAL SCORE': 'ISKOR NG PAGKAIN',
  'Balance score': 'Iskor ng balanse',
  'Add foods to see your score': 'Magdagdag ng pagkain para makita ang iskor',
  "LET'S MAKE A MEAL": 'BUMUO TAYO NG PAGKAIN',
  'Choose your ingredients': 'Piliin ang mga sangkap',
  'View your plate': 'Tingnan ang iyong plato',
  'All foods': 'Lahat ng pagkain',
  'Plants': 'Halaman',
  'Grains': 'Mga butil',
  'Protein': 'Protina',
  'Find a food': 'Maghanap ng pagkain',
  'Add 100 g to start, then enter any whole-gram amount or use + / - to adjust by 25 g. Values are estimates and vary by variety and preparation.': 'Magsimula sa 100 g, pagkatapos ay maglagay ng buong gramo o gamitin ang + / - para magdagdag o magbawas ng 25 g. Tantiya ang mga halaga at nag-iiba ayon sa uri at paghahanda.',
  'YOUR CREATION': 'GINAWA MO',
  "Today's plate": 'Plato ngayon',
  'Reset': 'I-reset',
  'Your plate is ready': 'Handa na ang iyong plato',
  'Add foods to see them here': 'Magdagdag ng pagkain para makita ito rito',
  'Interactive meal plate': 'Interactive na plato ng pagkain',
  'Total food weight': 'Kabuuang bigat ng pagkain',
  'FOOD WEIGHT BY GROUP': 'BIGAT NG PAGKAIN BAWAT GRUPO',
  'Estimated nutrition': 'Tinatayang nutrisyon',
  'Selected foods': 'Mga piniling pagkain',
  'Energy': 'Enerhiya',
  'Carbohydrates': 'Carbohydrates',
  'Fat': 'Taba',
  'Fiber': 'Hibla',
  'Nutrition values are scaled from the per-100 g entries in the': 'Kinukuwenta ang nutrisyon mula sa datos kada 100 g sa',
  'Philippine Food Composition Tables': 'Philippine Food Composition Tables',
  'Cooking and food varieties change values.': 'Nagbabago ang halaga ayon sa pagluluto at uri ng pagkain.',
  '. Cooking and food varieties change values.': '. Nagbabago ang halaga ayon sa pagluluto at uri ng pagkain.',
  'Analyze my meal': 'Suriin ang aking pagkain',
  'A learning tool, not personalized nutrition advice.': 'Kagamitang pampagkatuto ito, hindi personal na payo sa nutrisyon.',
  'YOUR SIMULATION': 'IYONG SIMULATION',
  'Meal balance results': 'Resulta ng balanse ng pagkain',
  'Ready to analyze': 'Handa nang suriin',
  'OVERALL BALANCE': 'PANGKALAHATANG BALANSE',
  'out of 100': 'sa 100',
  'Your meal story starts here': 'Dito nagsisimula ang kuwento ng iyong pagkain',
  'Add a few foods to your plate, then analyze your meal to see how the groups compare.': 'Magdagdag ng pagkain sa plato at suriin ito para makita ang paghahambing ng mga grupo.',
  'Tip: try adding foods from each group to explore different plate combinations.': 'Tip: magdagdag ng pagkain mula sa bawat grupo at subukan ang iba-ibang kombinasyon.',
  'PLATE DISTRIBUTION': 'HATI NG PLATO',
  'Target vs. actual': 'Target at aktuwal',
  'Actual': 'Aktuwal',
  'Food group': 'Grupo ng pagkain',
  'Share of selected food weight': 'Bahagi ng bigat ng mga piniling pagkain',
  'Print result card': 'I-print ang buod',
  'Share result': 'Ibahagi ang resulta',
  'Language': 'Wika',
  'English': 'Ingles',
  'Filipino': 'Filipino',
  'Analysis complete': 'Kumpleto na ang pagsusuri',
  'No foods selected': 'Walang napiling pagkain',
  'No foods selected yet.': 'Wala pang napiling pagkain.',
  'Summary copied to clipboard.': 'Nakopya ang buod.',
  'Sharing is unavailable; opening the print dialog.': 'Hindi available ang pagbabahagi; bubuksan ang pag-print.',
  'Could not share the summary. Try printing it instead.': 'Hindi maibahagi ang buod. Subukang i-print ito.',
  'Right on the learning target': 'Tugma sa target ng gawain',
  'Based on your food groups': 'Batay sa mga grupo ng pagkain mo',
  'A lovely balance': 'Magandang balanse',
  'A thoughtful start': 'Magandang simula',
  'Keep exploring': 'Patuloy na tumuklas',
  'Start by selecting your food.': 'Magsimula sa pagpili ng pagkain.',
  'Choose a few foods, then analyze your meal to compare the group proportions.': 'Pumili ng ilang pagkain at suriin ang mga proporsyon ng bawat grupo.',
  'Your plate will update as you add foods. There is no single right meal.': 'Magbabago ang plato habang nagdaragdag ka ng pagkain. Walang iisang tamang kombinasyon.',
  'Your plate has been reset.': 'Na-reset na ang iyong plato.',
  'For this activity target, try increasing a vegetables amount and see how your balance changes.': 'Subukan ang pagdagdag ng gulay upang makita kung paano nagbabago ang balanse.',
  'Your food groups are close to this activity\'s learning target. Nice work exploring a varied plate.': 'Malapit sa target ng gawaing ito ang mga grupo ng pagkain mo. Magaling sa pagsubok ng iba-ibang pagkain.',
  'Your plate includes a mix of food groups. A small adjustment could bring it closer to the example distribution.': 'May halo-halong grupo ng pagkain ang plato mo. Maaaring ilapit ito sa halimbawang hatian sa kaunting pagbabago.',
  'This combination is one way to build a meal. Try changing portions to see how the group mix shifts.': 'Isa lamang itong paraan ng pagbuo ng pagkain. Baguhin ang dami para makita kung paano nagbabago ang mga grupo.',
  'Just for learning. DietWise uses a simple food-group model to make nutrition concepts easier to explore. It does not account for individual needs or replace guidance from a qualified health professional.': 'Para sa pagkatuto lamang. Gumagamit ang DietWise ng payak na modelo ng mga grupo ng pagkain para madaling matuklasan ang nutrisyon. Hindi nito isinasaalang-alang ang indibidwal na pangangailangan o pinapalitan ang payo ng kwalipikadong propesyonal.',
  'Source: DOST-FNRI': 'Sanggunian: DOST-FNRI',
  'DIETWISE RESULT CARD': 'BUOD NG RESULTA NG DIETWISE',
  'My meal summary': 'Buod ng aking pagkain',
  'Foods and amounts': 'Mga pagkain at dami',
  'Nutrition values are estimates from PhilFCT entries per 100 g. This is a learning activity, not personalized nutrition advice.': 'Tantiya ang nutrisyon mula sa datos ng PhilFCT kada 100 g. Gawaing pampagkatuto ito, hindi personal na payo sa nutrisyon.',
  'A LITTLE HYDRATION': 'KAUNTING TUBIG',
  'Water tracker': 'Talaan ng pag-inom ng tubig',
  "Keep a casual count as you go. There's no target here.": 'Bilangin ang mga baso ng tubig na nainom mo. Walang itinakdang target dito.',
  'Remove a glass of water': 'Magbawas ng isang basong tubig',
  'Add a glass of water': 'Magdagdag ng isang basong tubig',
  'glasses': 'baso',
  'LEARN BY TRYING': 'MATUTO SA PAGSUBOK',
  'Plate challenges': 'Mga hamon sa pagbuo ng plato',
  'Build a plate and watch your progress': 'Bumuo ng plato at subaybayan ang progreso',
  'YOUR CHALLENGE': 'IYONG HAMON',
  'Choose a goal': 'Pumili ng layunin',
  'Balance the food groups': 'Balansehin ang mga grupo ng pagkain',
  'Try different foods': 'Sumubok ng iba-ibang pagkain',
  'Explore all four groups': 'Tuklasin ang apat na grupo',
  'Pick any challenge, then build or adjust your plate.': 'Pumili ng hamon, pagkatapos ay bumuo o mag-ayos ng iyong plato.',
  'Reach a balance score of 80 out of 100 for this activity\'s example distribution.': 'Abutin ang iskor na 80 sa 100 batay sa halimbawang hatian ng gawaing ito.',
  'Progress': 'Progreso',
  'Add foods to begin.': 'Magdagdag ng pagkain para magsimula.',
  'Challenge complete! Your plate is close to this activity\'s example distribution.': 'Tapos ang hamon! Malapit ang iyong plato sa halimbawang hatian ng gawaing ito.',
  'Add at least four different foods to explore variety on your plate.': 'Magdagdag ng hindi bababa sa apat na uri ng pagkain para subukan ang iba-ibang kombinasyon.',
  'Challenge complete! You used four or more different foods.': 'Tapos ang hamon! Gumamit ka ng apat o higit pang uri ng pagkain.',
  'Choose at least one food from vegetables, fruits, grains, and protein-rich foods.': 'Pumili ng kahit isang pagkain mula sa gulay, prutas, butil, at pagkaing may protina.',
  'Explore all four food groups': 'Tuklasin ang apat na grupo ng pagkain',
  'Challenge complete! Your plate includes all four food groups.': 'Tapos ang hamon! Kasama sa iyong plato ang apat na grupo ng pagkain.',
  'Adjust the amounts and watch your balance score move.': 'Baguhin ang dami at tingnan kung paano nagbabago ang iskor ng balanse.',
  'You are right around this activity target. Keep exploring different foods within each group.': 'Malapit ka na sa target ng gawaing ito. Patuloy na sumubok ng iba-ibang pagkain sa bawat grupo.',
  'HOW TO PLAY': 'PAANO LARUIN',
  'Experiment with your meal': 'Mag-eksperimento sa iyong pagkain',
  'Choose a challenge goal.': 'Pumili ng layunin ng hamon.',
  'Build or adjust your plate in Meal simulator.': 'Bumuo o mag-ayos ng plato sa Simulator ng pagkain.',
  'Watch your progress update as you make changes.': 'Subaybayan ang progreso habang gumagawa ng pagbabago.',
  'These are learning goals based on this activity\'s food-group model, not personal nutrition targets.': 'Mga layuning pampagkatuto ito batay sa modelo ng mga grupo ng pagkain, hindi personal na target sa nutrisyon.',
  'GETTING STARTED': 'PAGSISIMULA',
  'Help & guide': 'Tulong at gabay',
  'Build your plate': 'Buuin ang iyong plato',
  'Use the sidebar to switch panels. In Meal simulator, browse or filter foods, select Add 100 g to start, then enter an amount in grams or use + / - to adjust by 25 g. Search by food name to find an ingredient quickly.': 'Gamitin ang menu sa gilid para lumipat ng pahina. Sa Simulator ng pagkain, maghanap o mag-filter ng pagkain. Piliin ang Magdagdag ng 100 g, pagkatapos ay maglagay ng dami sa gramo o gamitin ang + / - para magbago nang 25 g. Maghanap gamit ang pangalan ng pagkain para mabilis na makita ang sangkap.',
  'Explore the balance': 'Tuklasin ang balanse',
  'Your plate, food-group mix, and estimated nutrition totals update as you choose foods. Select Analyze my meal to compare your plate with this activity\'s example distribution.': 'Nagbabago ang plato, halo ng mga grupo, at tinatayang nutrisyon habang pumipili ka. Piliin ang Suriin ang aking pagkain para ihambing ang plato sa halimbawang hatian.',
  'Try another combination': 'Sumubok ng ibang kombinasyon',
  'Choose one of the three goals in Challenge mode, then build or adjust your plate in Meal simulator. Progress updates automatically.': 'Pumili ng isa sa tatlong layunin sa Mode ng hamon, pagkatapos ay bumuo o mag-ayos ng plato sa Simulator ng pagkain. Awtomatikong nagbabago ang progreso.',
  'Balance the food groups: reach at least 80 out of 100.': 'Balansehin ang mga grupo ng pagkain: umabot ng hindi bababa sa 80 sa 100.',
  'Try different foods: select four or more different foods.': 'Sumubok ng iba-ibang pagkain: pumili ng apat o higit pang magkakaibang pagkain.',
  'Explore all four groups: include at least one food from vegetables, fruits, grains, and protein-rich foods.': 'Tuklasin ang apat na grupo: magsama ng kahit isang pagkain mula sa gulay, prutas, butil, at pagkaing may protina.',
  'The progress bar shows how close you are. A completion message appears when you meet the goal.': 'Ipinapakita ng progress bar kung gaano ka na kalapit. Lalabas ang mensahe ng pagkumpleto kapag naabot mo ang layunin.',
  'Change food amounts in grams to see how the score and nutrition estimates respond. Use Reset to clear the plate. Your plate and water count are saved in this browser.': 'Baguhin ang dami ng pagkain sa gramo para makita ang epekto sa iskor at nutrisyon. Gamitin ang I-reset para linisin ang plato. Naka-save sa browser na ito ang plato at bilang ng tubig.',
  'TRY AN EXAMPLE': 'SUMUBOK NG HALIMBAWA',
  'Sample meals': 'Mga halimbawang putahe',
  'Load an example plate, then adjust it in the simulator. Loading a sample replaces the foods currently on your plate.': 'Mag-load ng halimbawang plato at baguhin ito sa simulator. Papalitan ng sample ang mga pagkaing kasalukuyang nasa plato mo.',
  'Choose a sample meal': 'Pumili ng halimbawang putahe',
  'Choose a selected food': 'Pumili ng pagkaing nasa plato',
  'Choose a replacement': 'Pumili ng ipapalit',
  'Balanced starter': 'Balanseng panimula',
  'Plant-forward plate': 'Platang maraming pagkaing halaman',
  'Grain-heavy plate': 'Platang maraming butil',
  'Load sample': 'I-load ang sample',
  'Sample meal loaded onto your plate.': 'Na-load na sa plato mo ang halimbawang putahe.',
  'LEARN BY SWAPPING': 'MATUTO SA PAGPAPALIT',
  'Food swap activity': 'Gawain sa pagpapalit ng pagkain',
  'Choose a food on your plate and replace it with another food from the same group. The portion amount stays the same. If you have not saved a Before plate, the activity saves one automatically before the swap.': 'Pumili ng pagkain sa plato at palitan ito ng ibang pagkain mula sa parehong grupo. Hindi magbabago ang dami nito. Kung wala ka pang na-save na unang plato, awtomatiko itong ise-save bago magpalit.',
  'Food to replace': 'Pagkaing papalitan',
  'Replacement food': 'Ipapalit na pagkain',
  'Add foods to the plate first': 'Magdagdag muna ng pagkain sa plato',
  'Choose a food to replace first': 'Pumili muna ng pagkaing papalitan',
  'Swap food': 'Magpalit ng pagkain',
  'Food swapped. The before-and-after comparison is updated.': 'Napaltan na ang pagkain. Na-update na ang paghahambing.',
  'COMPARE YOUR PLATE': 'IHAMBING ANG IYONG PLATO',
  'Before-and-after comparison': 'Paghahambing ng bago at pagkatapos',
  'Set current plate as Before': 'Itakda ang kasalukuyang plato bilang Bago',
  'Clear comparison': 'I-clear ang paghahambing',
  'Save your current plate as Before, then change portions or swap foods to compare the results.': 'I-save ang kasalukuyang plato bilang Bago, pagkatapos ay baguhin ang dami o magpalit ng pagkain upang makita ang pagkakaiba.',
  'Add foods to your plate to start a comparison.': 'Magdagdag ng pagkain sa plato upang magsimula ng paghahambing.',
  'Save the current plate as Before to compare it.': 'I-save ang kasalukuyang plato bilang Bago upang maihambing ito.',
  'Comparison updated with the current plate.': 'Na-update ang paghahambing gamit ang kasalukuyang plato.',
  'Before plate saved.': 'Na-save ang unang plato.',
  'Comparison cleared.': 'Na-clear ang paghahambing.',
  'Food group mix': 'Halo ng mga grupo ng pagkain',
  'Group': 'Grupo',
  'Before': 'Bago',
  'Current': 'Kasalukuyan',
  'Change': 'Pagbabago',
  'Nutrient': 'Sustansya',
  'Group changes are measured in percentage points (pp).': 'Sinusukat sa percentage points (pp) ang pagbabago sa mga grupo.',
  'QUICK CHECK': 'MABILISANG PAGSUSULIT',
  'Check what you learned': 'Subukan ang iyong natutuhan',
  'Answer these three questions about the plate challenges.': 'Sagutin ang tatlong tanong tungkol sa mga hamon sa pagbuo ng plato.',
  '1. What score completes the balance challenge?': '1. Anong iskor ang kailangan upang makumpleto ang hamon sa balanse?',
  '2. How many different foods complete the variety challenge?': '2. Ilang magkakaibang pagkain ang kailangan sa hamon ng sari-saring pagkain?',
  '3. What do you need for the four-groups challenge?': '3. Ano ang kailangan sa hamon ng apat na grupo?',
  '50 out of 100': '50 sa 100',
  '80 out of 100': '80 sa 100',
  '100 out of 100': '100 sa 100',
  '2 foods': '2 pagkain',
  '4 foods': '4 na pagkain',
  '6 foods': '6 na pagkain',
  'At least one food from each group': 'Kahit isang pagkain mula sa bawat grupo',
  'Four foods from one group': 'Apat na pagkain mula sa iisang grupo',
  'Foods from any two groups': 'Pagkain mula sa kahit dalawang grupo',
  'Check answers': 'Suriin ang mga sagot',
  'Try again': 'Subukan muli',
  'Answer all three questions before checking.': 'Sagutin muna ang tatlong tanong bago suriin.',
  'You got 0 of 3 correct. Review the guide and try again.': 'Wala kang tamang sagot sa 3 tanong. Balikan ang gabay at subukan muli.',
  'You got 1 of 3 correct. Review the guide and try again.': 'May 1 kang tamang sagot sa 3 tanong. Balikan ang gabay at subukan muli.',
  'You got 2 of 3 correct. Review the guide and try again.': 'May 2 kang tamang sagot sa 3 tanong. Balikan ang gabay at subukan muli.',
  'You got 3 of 3 correct. Great job!': 'Tama ang lahat ng 3 sagot. Magaling!',
  'Nutrition totals are estimates scaled from food-composition entries per 100 g; variety and preparation affect actual values. The plate-balance score compares food-group weight shares with visual plate targets; it does not directly measure plate area. It is a learning aid, not a health or personalized nutrition assessment. Targets follow the adult Pinggang Pinoy guide: half fruits and vegetables, one-third grains, and one-sixth protein foods.': 'Tantiya ang kabuuang nutrisyon mula sa datos kada 100 g; nag-iiba ang halaga ayon sa uri at paghahanda. Inihahambing ng iskor ang bigat ng bawat grupo sa gabay ng Pinggang Pinoy. Kagamitang pampagkatuto ito, hindi pagsusuri sa kalusugan o personal na payo. Gabay para sa adulto: kalahati prutas at gulay, sangkatlo butil, at isang-anim na bahagi para sa protina.',
  'ABOUT NUTRITION': 'TUNGKOL SA NUTRISYON',
  'Nutrition, made simple': 'Simpleng paliwanag sa nutrisyon',
  'What is a balanced diet?': 'Ano ang balanseng pagkain?',
  'A varied mix of foods gives your body different nutrients. Balance can look different from one meal to the next.': 'Nagbibigay ng iba-ibang sustansya sa katawan ang sari-saring pagkain. Maaaring mag-iba ang balanse sa bawat kainan.',
  'Why plants matter': 'Bakit mahalaga ang mga halaman?',
  'Fruits and vegetables bring fiber, vitamins, and minerals, with a wide range of colors and flavors to enjoy.': 'May hibla, bitamina, at mineral ang prutas at gulay, at sari-sari ang kulay at lasa ng mga ito.',
  'Why protein matters': 'Bakit mahalaga ang protina?',
  'Protein foods help your body grow and repair itself. Beans, tofu, eggs, fish, and chicken are a few examples.': 'Tumutulong ang pagkaing may protina sa paglaki at pag-ayos ng katawan. Kabilang dito ang beans, tokwa, itlog, isda, at manok.',
  'Energy-giving foods': 'Mga pagkaing nagbibigay-enerhiya',
  'Grains and starchy foods provide energy for everyday activities. Rice, oats, corn, and sweet potato are examples.': 'Nagbibigay ng enerhiya para sa pang-araw-araw na gawain ang mga butil at pagkaing may almirol, tulad ng kanin, oats, mais, at kamote.',
  'Why water matters': 'Bakit mahalaga ang tubig?',
  'Water helps your body do many everyday jobs. Sip regularly and notice what feels comfortable for you.': 'Tumutulong ang tubig sa maraming gawain ng katawan. Uminom nang regular ayon sa iyong pangangailangan.',
  'Just for learning.': 'Para sa pagkatuto lamang.',
  'DietWise uses a simple food-group model to make nutrition concepts easier to explore. It does not account for individual needs or replace guidance from a qualified health professional.': 'Gumagamit ang DietWise ng payak na modelo ng mga grupo ng pagkain para madaling matuklasan ang mga konsepto ng nutrisyon. Hindi nito isinasaalang-alang ang indibidwal na pangangailangan o pinapalitan ang payo ng kwalipikadong propesyonal.',
  'Just for learning. DietWise uses a simple food-group model to make nutrition concepts easier to explore. It does not account for individual needs or replace guidance from a qualified health professional.': 'Para sa pagkatuto lamang. Gumagamit ang DietWise ng payak na modelo ng mga grupo ng pagkain para madaling matuklasan ang nutrisyon. Hindi nito isinasaalang-alang ang indibidwal na pangangailangan o pinapalitan ang payo ng kwalipikadong propesyonal.',
  'Explore. Build. Learn.': 'Tuklasin. Bumuo. Matuto.',
  'Made for curious eaters': 'Para sa mahilig tumuklas ng pagkain',
  'Banana (lakatan)': 'Saging (lakatan)',
  'Papaya (ripe)': 'Papaya (hinog)',
  'Mango (ripe)': 'Mangga (hinog)',
  'Carrots (raw)': 'Karot (hilaw)',
  'Pechay (boiled)': 'Pechay (pinakuluan)',
  'Malunggay (boiled)': 'Malunggay (pinakuluan)',
  'Squash (boiled)': 'Kalabasa (pinakuluan)',
  'Tomatoes (raw)': 'Kamatis (hilaw)',
  'White rice (boiled)': 'Puting kanin (pinakuluan)',
  'Yellow corn (boiled)': 'Dilaw na mais (pinakuluan)',
  'Oatmeal (cooked in water)': 'Oatmeal (niluto sa tubig)',
  'White sweet potato (boiled)': 'Puting kamote (pinakuluan)',
  'Brown bread': 'Tinapay na whole grain',
  'Egg (boiled)': 'Itlog (pinakuluan)',
  'Tilapia': 'Tilapia',
  'Chicken (boiled white meat)': 'Manok (pinakuluang laman)',
  'Soft tofu': 'Malambot na tokwa',
  'Monggo (boiled)': 'Monggo (pinakuluan)',
  'Vegetables': 'Mga gulay',
  'Fruits': 'Mga prutas',
  'Fruit': 'Prutas',
  'Grains & energy': 'Mga butil at enerhiya',
  'Grains': 'Mga butil',
  'Protein-rich foods': 'Mga pagkaing may protina',
  'No foods found. Try another search.': 'Walang nahanap na pagkain. Sumubok ng ibang paghahanap.',
  'Add 100 g': 'Magdagdag ng 100 g'
};

const englishTranslations = Object.fromEntries(Object.entries(filipinoTranslations).map(([english, filipino]) => [filipino, english]));
let language = 'en';
try {
  language = window.localStorage.getItem('dietwise-language') === 'fil' ? 'fil' : 'en';
} catch { /* Use English if storage is unavailable. */ }

const gramsByFood = Object.fromEntries(foods.map(food => [food.id, 0]));
let comparisonBefore = null;
const stateStorageKey = 'dietwise-state-v3';
let waterCount = 0;
let filter = 'all';
let searchTerm = '';
let analyzed = false;
let toastTimer;

// Restore the last meal when storage is available; the simulator still works without it.
try {
  const currentState = JSON.parse(window.localStorage.getItem(stateStorageKey) || 'null');
  const previousState = JSON.parse(window.localStorage.getItem('dietwise-state-v2') || 'null');
  const legacyState = JSON.parse(window.localStorage.getItem('dietwise-state') || 'null');
  const savedState = currentState || previousState || legacyState;
  if (savedState && typeof savedState === 'object') {
    if (currentState) {
      foods.forEach(food => {
        const value = currentState.gramsByFood?.[food.id];
        if (Number.isSafeInteger(value) && value >= 0) gramsByFood[food.id] = value;
      });
    } else if (previousState) {
      // Previous saved values counted 100 g portions; convert them to grams.
      foods.forEach(food => {
        const value = previousState.portions?.[food.id];
        if (Number.isSafeInteger(value) && value >= 0) gramsByFood[food.id] = value * 100;
      });
    }
    if (Number.isSafeInteger(savedState.waterCount) && savedState.waterCount >= 0) waterCount = savedState.waterCount;
  }
} catch { /* Storage may be disabled or contain invalid data. */ }

function saveState() {
  try {
    window.localStorage.setItem(stateStorageKey, JSON.stringify({ gramsByFood, waterCount }));
  } catch { /* Keep the current session usable when storage is unavailable. */ }
}

const $ = selector => document.querySelector(selector);
const foodById = id => foods.find(food => food.id === id);
const formatGrams = grams => new Intl.NumberFormat().format(grams);

const richTextOriginals = new WeakMap();
const textNodeOriginals = new WeakMap();
const attributeOriginals = new WeakMap();
function normalizedText(value) {
  return value.trim().replace(/[\u2019\u2018\x60]/g, "'").replace(/\s+/g, ' ');
}

function translateText(value) {
  const key = normalizedText(value);
  if (language === 'en') return englishTranslations[key] || value;
  if (filipinoTranslations[key]) return filipinoTranslations[key];

  let match = key.match(/^(\d+) \/ (\d+) (points|foods|groups)$/);
  if (match) return match[1] + ' / ' + match[2] + ' ' + ({ points: 'puntos', foods: 'pagkain', groups: 'grupo' }[match[3]]);
  match = key.match(/^Add (\d+) more different foods?\.$/);
  if (match) return 'Magdagdag pa ng ' + match[1] + ' magkakaibang pagkain.';
  match = key.match(/^Explore (\d+) more food groups?\.$/);
  if (match) return 'Tuklasin pa ang ' + match[1] + ' grupo ng pagkain.';
  match = key.match(/^For this activity target, try increasing a (.+) amount and see how your balance changes\.$/);
  if (match) {
    const group = match[1].charAt(0).toUpperCase() + match[1].slice(1);
    return 'Subukang dagdagan ang dami ng ' + translateText(group) + ' upang makita kung paano nagbabago ang balanse.';
  }
  match = key.match(/^(Fruits|Vegetables|Grains & energy|Protein-rich foods) \/ values per 100 g$/);
  if (match) return translateText(match[1]) + ' / datos kada 100 g';
  match = key.match(/^(.+): ([\d,]+) grams, ([\d.]+)% of selected food weight$/);
  if (match) return translateText(match[1]) + ': ' + match[2] + ' gramo, ' + match[3] + '% ng napiling bigat ng pagkain';
  match = key.match(/^(.+) (target|actual): ([\d.]+)%$/);
  if (match) return translateText(match[1]) + ' ' + translateText(match[2].charAt(0).toUpperCase() + match[2].slice(1)) + ': ' + match[3] + '%';
  match = key.match(/^Amount of (.+) in grams$/);
  if (match) return 'Dami ng ' + translateText(match[1]) + ' sa gramo';
  match = key.match(/^Decrease (.+) by 25 grams$/);
  if (match) return 'Bawasan ang ' + translateText(match[1]) + ' nang 25 gramo';
  match = key.match(/^Increase (.+) by 25 grams$/);
  if (match) return 'Dagdagan ang ' + translateText(match[1]) + ' nang 25 gramo';
  match = key.match(/^Add 100 grams of (.+)$/);
  if (match) return 'Magdagdag ng 100 gramo ng ' + translateText(match[1]);
  return value;
}

function applyLanguage() {
  document.documentElement.lang = language === 'fil' ? 'fil' : 'en';
  document.querySelectorAll('.guide-card p, .about-note p').forEach(element => {
    if (!richTextOriginals.has(element)) {
      richTextOriginals.set(element, { html: element.innerHTML, text: normalizedText(element.textContent) });
    }
    const original = richTextOriginals.get(element);
    if (language === 'fil') element.textContent = translateText(original.text);
    else element.innerHTML = original.html;
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    let record = textNodeOriginals.get(node);
    if (!record) {
      record = { original: node.nodeValue, translated: null };
      textNodeOriginals.set(node, record);
    } else if (record.translated !== null && node.nodeValue !== record.translated) {
      record.original = node.nodeValue;
    }
    const source = record.original;
    const core = source.trim();
    if (!core) continue;
    const leading = source.slice(0, source.indexOf(core));
    const trailing = source.slice(source.indexOf(core) + core.length);
    node.nodeValue = leading + translateText(core) + trailing;
    record.translated = node.nodeValue;
  }

  document.querySelectorAll('[placeholder], [aria-label], [title]').forEach(element => {
    let originals = attributeOriginals.get(element);
    if (!originals) {
      originals = new Map();
      attributeOriginals.set(element, originals);
    }
    ['placeholder', 'aria-label', 'title'].forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      const current = element.getAttribute(attribute);
      const record = originals.get(attribute);
      if (!record) originals.set(attribute, { original: current, translated: null });
      else if (record.translated !== null && current !== record.translated) record.original = current;
      const source = originals.get(attribute);
      source.translated = translateText(source.original);
      element.setAttribute(attribute, source.translated);
    });
  });
  document.querySelectorAll('.language-switch button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
}

const quantities = (meal = gramsByFood) => groups.map(group => foods.filter(food => food.group === group.id).reduce((sum, food) => sum + meal[food.id], 0));
const nutritionTotals = (meal = gramsByFood) => foods.reduce((total, food) => {
  Object.keys(total).forEach(key => { total[key] += food.nutrition[key] * meal[food.id] / 100; });
  return total;
}, { energy: 0, protein: 0, fat: 0, carbs: 0, fiber: 0 });

function getBalance(meal = gramsByFood) {
  const totals = quantities(meal);
  const total = totals.reduce((sum, amount) => sum + amount, 0);
  const actual = total ? totals.map(amount => amount / total * 100) : groups.map(() => 0);
  // Divide the total absolute percentage gap by 200 so a perfect target match is 100.
  const score = total ? Math.max(0, Math.min(100, 100 * (1 - actual.reduce((sum, value, index) => sum + Math.abs(value - groups[index].target), 0) / 200))) : 0;
  return { totals, total, actual, score: Math.round(score) };
}

function renderFoodList() {
  const visible = foods.filter(food => (filter === 'all' || (filter === 'veg' ? ['veg', 'fruit'].includes(food.group) : food.group === filter)) && (food.name.toLowerCase().includes(searchTerm) || translateText(food.name).toLowerCase().includes(searchTerm)));
  $('#food-count').textContent = visible.length;
  $('#food-list').innerHTML = visible.map(food => {
    const grams = gramsByFood[food.id];
    const controls = grams > 0
      ? '<button class="qty-button" data-action="minus" data-id="' + food.id + '" aria-label="Decrease ' + food.name + ' by 25 grams">&#8722;</button>' +
        '<label class="portion-control"><input class="portion-input" type="number" min="0" step="1" inputmode="numeric" data-id="' + food.id + '" value="' + grams + '" aria-label="Amount of ' + food.name + ' in grams"><span>g</span></label>' +
        '<button class="qty-button" data-action="plus" data-id="' + food.id + '" aria-label="Increase ' + food.name + ' by 25 grams">+</button>'
      : '<button class="add-button" data-action="add" data-id="' + food.id + '" aria-label="Add 100 grams of ' + food.name + '">Add 100 g</button>';

    return '<div class="food-row">' +
      '<span class="food-emoji" aria-hidden="true">' + food.emoji + '</span>' +
      '<div><div class="food-name">' + food.name + '</div><div class="food-category">' + food.groupName + ' / values per 100 g</div></div>' +
      '<div class="food-actions">' + controls + '</div>' +
      '</div>';
  }).join('') || '<div class="empty-search">No foods found. Try another search.</div>';
}

function renderPlate() {
  const picked = foods.filter(food => gramsByFood[food.id] > 0);
  $('#plate-empty').style.display = picked.length ? 'none' : 'flex';
  $('#plate-foods').innerHTML = picked.map(food =>
    '<span class="plate-item" title="' + food.name + ': ' + formatGrams(gramsByFood[food.id]) + ' g">' +
    food.emoji + '<small>' + formatGrams(gramsByFood[food.id]) + 'g</small></span>'
  ).join('');
}

function renderOverview() {
  const { totals, total, score } = getBalance();
  $('#veg-summary').innerHTML = formatGrams(totals[0] + totals[1]) + '<span> g</span>';
  $('#grain-summary').innerHTML = formatGrams(totals[2]) + '<span> g</span>';
  $('#protein-summary').innerHTML = formatGrams(totals[3]) + '<span> g</span>';
  $('#total-portions').textContent = formatGrams(total) + ' g';
  $('#overview-score').textContent = total ? score : '\u2014';
  $('#score-suffix').style.display = total ? 'inline' : 'none';
  $('#score-caption').textContent = total ? (score === 100 ? 'Right on the learning target' : 'Based on your food groups') : 'Add foods to see your score';
  $('#meal-groups').innerHTML = '<div class="meal-groups-title">FOOD WEIGHT BY GROUP</div>' + groups.map((group, index) => {
    const percent = total ? Math.round(totals[index] / total * 100) : 0;
    return '<div class="meal-group">' +
      '<div class="meal-group-label"><i style="background:' + group.color + '"></i><span>' + group.name + '</span></div>' +
      '<strong>' + formatGrams(totals[index]) + ' g</strong><span class="group-percent">' + percent + '%</span>' +
      '<div class="portion-track" role="img" aria-label="' + group.name + ': ' + formatGrams(totals[index]) + ' grams, ' + percent + '% of selected food weight"><span style="width:' + percent + '%;--portion-color:' + group.color + '"></span></div>' +
      '</div>';
  }).join('');
  renderPlate();
}

function renderNutrition() {
  const totals = nutritionTotals();
  $('#nutrition-energy').textContent = `${Math.round(totals.energy)} kcal`;
  $('#nutrition-protein').textContent = `${totals.protein.toFixed(1)} g`;
  $('#nutrition-carbs').textContent = `${totals.carbs.toFixed(1)} g`;
  $('#nutrition-fat').textContent = `${totals.fat.toFixed(1)} g`;
  $('#nutrition-fiber').textContent = `${totals.fiber.toFixed(1)} g`;
}

function addSelectOption(select, value, label) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = label;
  select.append(option);
}

function renderFoodSwap() {
  const sourceSelect = $('#food-swap-source');
  const targetSelect = $('#food-swap-target');
  const previousSource = sourceSelect.value;
  const previousTarget = targetSelect.value;
  const selectedFoods = foods.filter(food => gramsByFood[food.id] > 0);

  sourceSelect.replaceChildren();
  addSelectOption(sourceSelect, '', selectedFoods.length ? translateText('Choose a selected food') : translateText('Add foods to the plate first'));
  selectedFoods.forEach(food => addSelectOption(sourceSelect, food.id, translateText(food.name)));
  sourceSelect.value = selectedFoods.some(food => food.id === previousSource) ? previousSource : (selectedFoods[0]?.id || '');

  const sourceFood = foodById(sourceSelect.value);
  const replacements = sourceFood ? foods.filter(food => food.group === sourceFood.group && food.id !== sourceFood.id) : [];
  targetSelect.replaceChildren();
  addSelectOption(targetSelect, '', sourceFood ? translateText('Choose a replacement') : translateText('Choose a food to replace first'));
  replacements.forEach(food => addSelectOption(targetSelect, food.id, translateText(food.name)));
  targetSelect.value = replacements.some(food => food.id === previousTarget) ? previousTarget : '';
  targetSelect.disabled = !replacements.length;
  $('#swap-food-button').disabled = !sourceFood || !targetSelect.value;
}

function formatDifference(value, unit, digits = 1) {
  const rounded = Number(value.toFixed(digits));
  const sign = rounded > 0 ? '+' : '';
  return sign + rounded.toFixed(digits) + ' ' + unit;
}

function renderComparison() {
  const current = getBalance();
  const saveButton = $('#save-before-button');
  const clearButton = $('#clear-comparison-button');
  const output = $('#comparison-output');
  saveButton.disabled = current.total === 0;
  clearButton.disabled = !comparisonBefore;

  if (!comparisonBefore) {
    $('#comparison-status').textContent = current.total
      ? translateText('Save the current plate as Before to compare it.')
      : translateText('Add foods to your plate to start a comparison.');
    output.hidden = true;
    return;
  }

  $('#comparison-status').textContent = translateText('Comparison updated with the current plate.');
  output.hidden = false;
  const before = getBalance(comparisonBefore);
  $('#comparison-groups').innerHTML = groups.map((group, index) => {
    const beforePercent = before.actual[index];
    const currentPercent = current.actual[index];
    return `<tr><th scope="row">${translateText(group.name)}</th><td>${beforePercent.toFixed(1)}%</td><td>${currentPercent.toFixed(1)}%</td><td>${formatDifference(currentPercent - beforePercent, 'pp')}</td></tr>`;
  }).join('');

  const beforeNutrition = nutritionTotals(comparisonBefore);
  const currentNutrition = nutritionTotals();
  const nutrients = [
    { label: 'Energy', key: 'energy', unit: 'kcal', digits: 0 },
    { label: 'Protein', key: 'protein', unit: 'g', digits: 1 },
    { label: 'Carbohydrates', key: 'carbs', unit: 'g', digits: 1 },
    { label: 'Fat', key: 'fat', unit: 'g', digits: 1 },
    { label: 'Fiber', key: 'fiber', unit: 'g', digits: 1 }
  ];
  $('#comparison-nutrition').innerHTML = nutrients.map(nutrient => {
    const beforeValue = beforeNutrition[nutrient.key];
    const currentValue = currentNutrition[nutrient.key];
    const format = value => value.toFixed(nutrient.digits) + ' ' + nutrient.unit;
    return `<tr><th scope="row">${translateText(nutrient.label)}</th><td>${format(beforeValue)}</td><td>${format(currentValue)}</td><td>${formatDifference(currentValue - beforeValue, nutrient.unit, nutrient.digits)}</td></tr>`;
  }).join('');
}

function renderMealTools() {
  $('#load-sample-button').disabled = !$('#sample-meal-select').value;
  renderFoodSwap();
  renderComparison();
}

function renderResults() {
  const { totals, total, actual, score } = getBalance();
  $('#distribution-list').innerHTML = groups.map((group, i) => `<div class="distribution-row"><span class="distribution-label">${group.name}</span><div class="progress-track"><i class="progress-target" style="width:${group.target}%"></i><i class="progress-actual" style="width:${actual[i]}%"></i></div><span class="percent-label">${group.target}%</span><span class="percent-label actual">${total ? Math.round(actual[i]) : 0}%</span></div>`).join('');
  $('#chart-columns').innerHTML = groups.map((group, i) => `<div class="chart-group"><i class="chart-bar target" style="height:${group.target}%" title="${group.name} target: ${group.target}%"></i><i class="chart-bar actual" style="height:${actual[i]}%" title="${group.name} actual: ${total ? Math.round(actual[i]) : 0}%"></i><small>${group.short}</small></div>`).join('');

  if (!analyzed) return;
  $('#result-status').textContent = total ? 'Analysis complete' : 'No foods selected';
  $('#result-status').classList.add('analyzed');
  if (!total) {
    $('#result-score').textContent = '—';
    $('#score-ring').style.background = 'conic-gradient(#edf1ed 0deg 360deg)';
    $('#result-title').textContent = 'Start by selecting your food.';
    $('#result-feedback').textContent = 'Choose a few foods, then analyze your meal to compare the group proportions.';
    $('#suggestion-text').textContent = 'Your plate will update as you add foods. There is no single right meal.';
    return;
  }

  $('#result-score').textContent = score;
  $('#score-ring').style.background = `conic-gradient(#6f9d75 ${score * 3.6}deg,#edf1ed ${score * 3.6}deg 360deg)`;
  const gap = actual.map((value, index) => ({ index, difference: groups[index].target - value })).sort((a, b) => b.difference - a.difference);
  if (score >= 90) {
    $('#result-title').textContent = 'A lovely balance';
    $('#result-feedback').textContent = 'Your food groups are close to this activity’s learning target. Nice work exploring a varied plate.';
  } else if (score >= 65) {
    $('#result-title').textContent = 'A thoughtful start';
    $('#result-feedback').textContent = 'Your plate includes a mix of food groups. A small adjustment could bring it closer to the example distribution.';
  } else {
    $('#result-title').textContent = 'Keep exploring';
    $('#result-feedback').textContent = 'This combination is one way to build a meal. Try changing portions to see how the group mix shifts.';
  }
  if (gap[0].difference > 1) {
    const group = groups[gap[0].index];
    $('#suggestion-text').textContent = 'For this activity target, try increasing a ' + group.name.toLowerCase() + ' amount and see how your balance changes.';
  } else {
    $('#suggestion-text').textContent = 'You are right around this activity target. Keep exploring different foods within each group.';
  }
}

function renderChallenge() {
  const challenge = $('#challenge-select').value;
  const { score, total, totals } = getBalance();
  const selectedFoodCount = foods.filter(food => gramsByFood[food.id] > 0).length;
  let current = 0;
  let target = 1;
  let label = '';
  let complete = false;

  if (challenge === 'variety') {
    $('#challenge-title').textContent = 'Try different foods';
    $('#challenge-description').textContent = 'Add at least four different foods to explore variety on your plate.';
    current = selectedFoodCount;
    target = 4;
    label = current + ' / ' + target + ' foods';
    complete = current >= target;
    $('#challenge-status').textContent = complete
      ? 'Challenge complete! You used four or more different foods.'
      : 'Add ' + (target - current) + ' more different food' + (target - current === 1 ? '' : 's') + '.';
  } else if (challenge === 'groups') {
    $('#challenge-title').textContent = 'Explore all four groups';
    $('#challenge-description').textContent = 'Choose at least one food from vegetables, fruits, grains, and protein-rich foods.';
    current = totals.filter(amount => amount > 0).length;
    target = 4;
    label = current + ' / ' + target + ' groups';
    complete = current >= target;
    $('#challenge-status').textContent = complete
      ? 'Challenge complete! Your plate includes all four food groups.'
      : 'Explore ' + (target - current) + ' more food group' + (target - current === 1 ? '' : 's') + '.';
  } else {
    $('#challenge-title').textContent = 'Balance the food groups';
    $('#challenge-description').textContent = "Reach a balance score of 80 out of 100 for this activity's example distribution.";
    current = score;
    target = 80;
    label = current + ' / ' + target + ' points';
    complete = total > 0 && score >= target;
    $('#challenge-status').textContent = complete
      ? 'Challenge complete! Your plate is close to this activity\'s example distribution.'
      : (total ? 'Adjust the amounts and watch your balance score move.' : 'Add foods to begin.');
  }

  const progress = Math.min(100, Math.round(current / target * 100));
  $('#challenge-progress-label').textContent = label;
  $('#challenge-progress-track').setAttribute('aria-valuenow', progress);
  $('#challenge-progress-track').setAttribute('aria-valuetext', label);
  $('#challenge-progress-fill').style.width = progress + '%';
  $('#challenge-status').classList.toggle('is-complete', complete);
}

function renderResultCard() {
  const picked = foods.filter(food => gramsByFood[food.id] > 0);
  const { total, score } = getBalance();
  const totals = nutritionTotals();
  $('#result-card-date').textContent = new Date().toLocaleDateString(language === 'fil' ? 'fil-PH' : 'en-PH', { dateStyle: 'long' });
  $('#result-card-score').textContent = total ? String(score) : '\u2014';
  $('#result-card-food-list').innerHTML = picked.length
    ? picked.map(food => '<li><span>' + food.name + '</span><strong>' + formatGrams(gramsByFood[food.id]) + ' g</strong></li>').join('')
    : '<li class="result-card-empty">No foods selected yet.</li>';
  $('#result-card-energy').textContent = Math.round(totals.energy) + ' kcal';
  $('#result-card-protein').textContent = totals.protein.toFixed(1) + ' g';
  $('#result-card-carbs').textContent = totals.carbs.toFixed(1) + ' g';
  $('#result-card-fat').textContent = totals.fat.toFixed(1) + ' g';
  $('#result-card-fiber').textContent = totals.fiber.toFixed(1) + ' g';
}

function render() {
  renderFoodList();
  renderOverview();
  renderNutrition();
  renderMealTools();
  renderResults();
  renderChallenge();
  renderResultCard();
  applyLanguage();
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = translateText(message);
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

$('#food-list').addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const id = button.dataset.id;
  if (button.dataset.action === 'add') gramsByFood[id] = 100;
  else gramsByFood[id] = Math.max(0, gramsByFood[id] + (button.dataset.action === 'plus' ? 25 : -25));
  saveState();
  render();
});

$('#food-list').addEventListener('change', event => {
  const input = event.target.closest('input.portion-input');
  if (!input) return;
  const id = input.dataset.id;
  const grams = Number(input.value);
  if (!Number.isSafeInteger(grams) || grams < 0) {
    input.value = gramsByFood[id];
    return;
  }
  gramsByFood[id] = grams;
  saveState();
  // Update the rest of the simulator without replacing the focused input row.
  renderOverview();
  renderNutrition();
  renderMealTools();
  renderResults();
  renderChallenge();
  renderResultCard();
  applyLanguage();
});

$('#challenge-select').addEventListener('change', () => {
  renderChallenge();
  applyLanguage();
});

document.querySelectorAll('.filter-tab').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    const isSelected = tab === button;
    tab.classList.toggle('selected', isSelected);
    tab.setAttribute('aria-pressed', String(isSelected));
  });
  filter = button.dataset.filter;
  renderFoodList();
  applyLanguage();
}));

$('#food-search').addEventListener('input', event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderFoodList();
  applyLanguage();
});

$('#sample-meal-select').addEventListener('change', () => {
  $('#load-sample-button').disabled = !$('#sample-meal-select').value;
});

$('#load-sample-button').addEventListener('click', () => {
  const sample = sampleMeals.find(meal => meal.id === $('#sample-meal-select').value);
  if (!sample) return;
  Object.keys(gramsByFood).forEach(id => { gramsByFood[id] = sample.portions[id] || 0; });
  saveState();
  render();
  showToast('Sample meal loaded onto your plate.');
});

$('#food-swap-source').addEventListener('change', () => renderFoodSwap());
$('#food-swap-target').addEventListener('change', () => { $('#swap-food-button').disabled = !$('#food-swap-target').value; });
$('#swap-food-button').addEventListener('click', () => {
  const sourceId = $('#food-swap-source').value;
  const targetId = $('#food-swap-target').value;
  if (!sourceId || !targetId || foodById(sourceId).group !== foodById(targetId).group) return;
  if (!comparisonBefore) comparisonBefore = { ...gramsByFood };
  gramsByFood[targetId] += gramsByFood[sourceId];
  gramsByFood[sourceId] = 0;
  saveState();
  render();
  showToast('Food swapped. The before-and-after comparison is updated.');
});

$('#save-before-button').addEventListener('click', () => {
  if (!getBalance().total) return;
  comparisonBefore = { ...gramsByFood };
  renderMealTools();
  showToast('Before plate saved.');
});

$('#clear-comparison-button').addEventListener('click', () => {
  comparisonBefore = null;
  renderComparison();
  showToast('Comparison cleared.');
});

$('#check-quiz-button').addEventListener('click', () => {
  const answers = [
    document.querySelector('input[name="quiz-balance"]:checked')?.value,
    document.querySelector('input[name="quiz-variety"]:checked')?.value,
    document.querySelector('input[name="quiz-groups"]:checked')?.value
  ];
  if (answers.some(answer => !answer)) {
    $('#quiz-feedback').textContent = translateText('Answer all three questions before checking.');
    return;
  }
  const correct = [answers[0] === '80', answers[1] === '4', answers[2] === 'one-each'].filter(Boolean).length;
  $('#quiz-feedback').textContent = translateText(`You got ${correct} of 3 correct.${correct === 3 ? ' Great job!' : ' Review the guide and try again.'}`);
});

$('#reset-quiz-button').addEventListener('click', () => {
  document.querySelectorAll('.quiz-question input').forEach(input => { input.checked = false; });
  $('#quiz-feedback').textContent = '';
});

function buildShareSummary() {
  const picked = foods.filter(food => gramsByFood[food.id] > 0);
  const { total, score } = getBalance();
  const totals = nutritionTotals();
  const lines = [translateText('DIETWISE RESULT CARD'), translateText('My meal summary'), ''];
  lines.push(translateText('Foods and amounts') + ':');
  lines.push(...(picked.length
    ? picked.map(food => '- ' + translateText(food.name) + ': ' + formatGrams(gramsByFood[food.id]) + ' g')
    : ['- ' + translateText('No foods selected yet.') ]));
  lines.push('', translateText('Balance score') + ': ' + (total ? score + ' / 100' : '\u2014'));
  lines.push(translateText('Estimated nutrition') + ':');
  lines.push(translateText('Energy') + ': ' + Math.round(totals.energy) + ' kcal');
  lines.push(translateText('Protein') + ': ' + totals.protein.toFixed(1) + ' g');
  lines.push(translateText('Carbohydrates') + ': ' + totals.carbs.toFixed(1) + ' g');
  lines.push(translateText('Fat') + ': ' + totals.fat.toFixed(1) + ' g');
  lines.push(translateText('Fiber') + ': ' + totals.fiber.toFixed(1) + ' g');
  return lines.join('\n');
}

async function shareResult() {
  const text = buildShareSummary();
  try {
    if (navigator.share) {
      await navigator.share({ title: translateText('DIETWISE RESULT CARD'), text });
      return;
    }
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      showToast('Summary copied to clipboard.');
      return;
    }
    showToast('Sharing is unavailable; opening the print dialog.');
    renderResultCard();
    applyLanguage();
    window.print();
  } catch (error) {
    if (error.name !== 'AbortError') showToast('Could not share the summary. Try printing it instead.');
  }
}

$('#print-result-button').addEventListener('click', () => {
  renderResultCard();
  applyLanguage();
  window.print();
});

$('#share-result-button').addEventListener('click', shareResult);

document.querySelectorAll('.language-switch [data-language]').forEach(button => button.addEventListener('click', () => {
  language = button.dataset.language;
  try { window.localStorage.setItem('dietwise-language', language); } catch { /* Language selection still works for this session. */ }
  render();
}));

$('#reset-button').addEventListener('click', () => {
  Object.keys(gramsByFood).forEach(id => gramsByFood[id] = 0);
  comparisonBefore = null;
  saveState();
  analyzed = false;
  $('#result-status').textContent = 'Ready to analyze';
  $('#result-status').classList.remove('analyzed');
  $('#result-score').textContent = '—';
  $('#score-ring').style.background = 'conic-gradient(#edf1ed 0deg 360deg)';
  $('#result-title').textContent = 'Your meal story starts here';
  $('#result-feedback').textContent = 'Add a few foods to your plate, then analyze your meal to see how the groups compare.';
  $('#suggestion-text').textContent = 'Tip: try adding foods from each group to explore different plate combinations.';
  render();
  showToast('Your plate has been reset.');
});

$('#analyze-button').addEventListener('click', () => {
  analyzed = true;
  renderResults();
  activatePanel('nutrition-analysis');
  window.setTimeout(() => $('#results').scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
});

$('#water-plus').addEventListener('click', () => { waterCount += 1; $('#water-count').textContent = waterCount; saveState(); });
$('#water-minus').addEventListener('click', () => { waterCount = Math.max(0, waterCount - 1); $('#water-count').textContent = waterCount; saveState(); });

const pagePanels = [...document.querySelectorAll('.page-content > [data-panel]')];
const navigationLinks = [...document.querySelectorAll('.nav-link[data-section]')];
const pagePanelIds = new Set(pagePanels.map(panel => panel.dataset.panel));

const nutritionDateInput = $('#nutrition-date');
let nutritionSelectedDate = localDateString(new Date());
let nutritionPeriod = 'week';
let nutritionTrendMetric = 'calories';
let nutritionRequestNumber = 0;
let nutritionFoods = [];
let nutritionDashboard = null;

function localDateString(value) {
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`;
}

function nutritionEscape(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
}

function nutritionNumber(value, digits = 0) {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: digits }).format(Number(value) || 0);
}

function nutritionDateLabel(isoDate, options = { month: 'short', day: 'numeric' }) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Intl.DateTimeFormat(undefined, options).format(new Date(year, month - 1, day, 12));
}

function csrfToken() {
  const match = document.cookie.match(/(?:^|; )csrftoken=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : '';
}

async function nutritionApi(url, options = {}) {
  const headers = { 'Accept': 'application/json', ...(options.headers || {}) };
  if (!['GET', 'HEAD', 'OPTIONS'].includes((options.method || 'GET').toUpperCase())) {
    headers['X-CSRFToken'] = csrfToken();
  }
  if (options.body) {
    headers['Content-Type'] = 'application/json';
  }
  const response = await fetch(url, { credentials: 'same-origin', ...options, headers });
  let result;
  try { result = await response.json(); }
  catch { throw new Error('The Nutrition Analysis API is not running here. Stop this server and start DietWise with `python main.py`, then reopen the page.'); }
  if (!response.ok) throw new Error(result.error || 'The nutrition request could not be completed.');
  return result;
}

function showNutritionError(message = '') {
  const error = $('#nutrition-error');
  error.textContent = message;
  error.hidden = !message;
}

function setNutritionTargets(targets) {
  const form = $('#nutrition-target-form');
  Object.entries(targets || {}).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value;
  });
}

function renderNutritionFoods(foodList) {
  nutritionFoods = foodList || [];
  const select = $('#diary-food');
  const previous = select.value;
  select.innerHTML = '<option value="">Choose a food</option>' + nutritionFoods.map(food =>
    `<option value="${nutritionEscape(food.id)}">${nutritionEscape(food.emoji)} ${nutritionEscape(food.name)}</option>`
  ).join('');
  if (nutritionFoods.some(food => food.id === previous)) select.value = previous;
}

function renderDailyNutrition(data) {
  const totals = data.daily || {};
  const targets = data.targets || {};
  const calories = Number(totals.calories) || 0;
  const calorieTarget = Number(targets.calories) || 0;
  const remaining = calorieTarget - calories;
  const macroCards = [
    ['Protein', 'protein', 'g'], ['Carbohydrates', 'carbohydrates', 'g'], ['Fat', 'fat', 'g']
  ];
  if (data.supported_nutrients.includes('fiber')) macroCards.push(['Fiber', 'fiber', 'g']);
  $('#nutrition-daily-summary').innerHTML =
    `<article class="nutrition-stat calorie-stat"><div class="nutrition-stat-label">Calories consumed</div><div class="nutrition-stat-value">${nutritionNumber(calories)} <small>kcal</small></div><div class="nutrition-stat-foot"><span>Target ${nutritionNumber(calorieTarget)} kcal</span><strong>${remaining >= 0 ? `${nutritionNumber(remaining)} remaining` : `${nutritionNumber(Math.abs(remaining))} over`}</strong></div></article>` +
    macroCards.map(([label, key, unit]) => {
      const value = Number(totals[key]) || 0;
      const target = Number(targets[key]) || 0;
      return `<article class="nutrition-stat"><div class="nutrition-stat-label">${label}</div><div class="nutrition-stat-value">${nutritionNumber(value, 1)} <small>${unit}</small></div><div class="nutrition-stat-foot"><span>Target ${nutritionNumber(target, 1)} ${unit}</span><strong>${target ? `${Math.round(value / target * 100)}%` : '—'}</strong></div></article>`;
    }).join('');

  const macros = [
    ['Protein', 'protein', 'g'], ['Carbohydrates', 'carbohydrates', 'g'], ['Fat', 'fat', 'g']
  ];
  $('#macro-progress-list').innerHTML = macros.map(([label, key, unit]) => {
    const actual = Number(totals[key]) || 0;
    const target = Number(targets[key]) || 0;
    const percent = target ? actual / target * 100 : 0;
    return `<div class="macro-progress-item"><div class="macro-progress-top"><strong>${label}</strong><span>${nutritionNumber(actual, 1)} ${unit} <small>of ${nutritionNumber(target, 1)} ${unit}</small></span></div><div class="macro-track" role="progressbar" aria-label="${label} intake" aria-valuemin="0" aria-valuemax="${target}" aria-valuenow="${Math.min(actual, target)}" aria-valuetext="${nutritionNumber(actual, 1)} ${unit} of ${nutritionNumber(target, 1)} ${unit}; ${Math.round(percent)} percent"><span style="width:${Math.min(100, percent)}%"></span></div><div class="macro-progress-foot"><span>${Math.round(percent)}% of target</span><span>${percent >= 100 ? 'Target reached' : `${nutritionNumber(Math.max(0, target - actual), 1)} ${unit} to target`}</span></div></div>`;
  }).join('');

  const nutrients = [
    ['Fiber', 'fiber', 'g'], ['Calcium', 'calcium', 'mg'], ['Iron', 'iron', 'mg'],
    ['Vitamin A', 'vitamin_a', 'µg'], ['Vitamin C', 'vitamin_c', 'mg'],
    ['Potassium', 'potassium', 'mg'], ['Sodium', 'sodium', 'mg']
  ];
  const available = nutrients.filter(([, key]) => data.supported_nutrients.includes(key));
  $('#micronutrient-list').innerHTML = available.length
    ? available.map(([label, key, unit]) => `<div class="micronutrient-row"><span>${label}</span><strong>${nutritionNumber(totals[key], 1)} ${unit}</strong></div>`).join('')
    : '<p class="empty-nutrients">The current food composition data does not include micronutrient values.</p>';

  const entriesExist = data.entries.length > 0;
  const insight = (message, warning = false) => `<li${warning ? ' class="is-warning"' : ''}>${message}</li>`;
  const insights = [];
  if (!entriesExist) {
    insights.push(insight('Log foods to see how your intake compares with your selected targets.'));
  } else {
    const caloriePercent = calorieTarget ? calories / calorieTarget * 100 : 0;
    insights.push(caloriePercent >= 90 && caloriePercent <= 110
      ? insight('Your calorie intake is close to your selected daily target.')
      : caloriePercent < 90
        ? insight('Your logged calorie intake is below your selected daily target so far.')
        : insight('Your logged calorie intake is above your selected daily target.', true));
    [['protein', 'protein'], ['carbohydrates', 'carbohydrate'], ['fat', 'fat'], ...(data.supported_nutrients.includes('fiber') ? [['fiber', 'fiber']] : [])].forEach(([key, label]) => {
      const value = Number(totals[key]) || 0;
      const target = Number(targets[key]) || 0;
      const percent = target ? value / target * 100 : 0;
      if (percent < 80) insights.push(insight(`Your ${label} intake is below your selected target so far.`));
      else if (percent > 120) insights.push(insight(`Your ${label} intake is above your selected target.`, true));
    });
    if (insights.length === 1) insights.push(insight('Your logged nutrients are near the targets you selected.'));
  }
  $('#nutrition-insights').innerHTML = insights.slice(0, 5).join('');
}

function renderNutritionReports(data) {
  const days = data.trend || [];
  const totals = data.period_totals || {};
  const dayCount = Math.max(1, days.length);
  const averageCalories = (Number(totals.calories) || 0) / dayCount;
  const target = Number(data.targets.calories) || 0;
  const label = data.period === 'month' ? 'Monthly' : 'Weekly';
  const metricLabels = { calories: 'Calories', protein: 'Protein', carbohydrates: 'Carbohydrates', fat: 'Fat' };
  const metricUnits = { calories: 'kcal', protein: 'g', carbohydrates: 'g', fat: 'g' };
  const metricTargets = { calories: data.targets.calories, protein: data.targets.protein, carbohydrates: data.targets.carbohydrates, fat: data.targets.fat };
  $('#nutrition-period-label').textContent = `${nutritionDateLabel(data.period_start)} – ${nutritionDateLabel(data.period_end, { month: 'short', day: 'numeric', year: 'numeric' })}`;
  $('#nutrition-period-summary').innerHTML = [
    [`${label} calories`, `${nutritionNumber(totals.calories)} kcal`],
    ['Daily average', `${nutritionNumber(averageCalories)} kcal`],
    ['Average vs. target', `${target ? Math.round(averageCalories / target * 100) : 0}%`]
  ].map(([title, value]) => `<article class="report-stat"><span>${title}</span><strong>${value}</strong></article>`).join('');

  document.querySelectorAll('[data-trend-metric]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.trendMetric === nutritionTrendMetric));
  });
  const metricLabel = metricLabels[nutritionTrendMetric] || metricLabels.calories;
  const metricUnit = metricUnits[nutritionTrendMetric] || metricUnits.calories;
  const metricTarget = Number(metricTargets[nutritionTrendMetric]) || 0;
  $('#nutrition-trend-title').textContent = `Daily ${metricLabel.toLowerCase()} trend`;
  $('#nutrition-trend-key').textContent = metricLabel;
  const width = 760, height = 220, left = 44, right = 15, top = 15, bottom = 31;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const maximum = Math.max(metricTarget, ...days.map(item => Number(item[nutritionTrendMetric]) || 0), 10) * 1.12;
  const xAt = index => left + (days.length <= 1 ? plotWidth / 2 : index * plotWidth / (days.length - 1));
  const yAt = value => top + plotHeight - Math.min(maximum, Number(value) || 0) / maximum * plotHeight;
  const points = days.map((item, index) => `${xAt(index)},${yAt(item[nutritionTrendMetric])}`).join(' ');
  const goalY = yAt(metricTarget);
  const grid = [0, .5, 1].map(fraction => {
    const y = top + plotHeight * fraction;
    return `<line class="trend-grid-line" x1="${left}" x2="${width - right}" y1="${y}" y2="${y}"/><text class="trend-axis-label" x="${left - 7}" y="${y + 3}" text-anchor="end">${nutritionNumber(maximum * (1 - fraction))}</text>`;
  }).join('');
  const stride = data.period === 'month' ? 5 : 1;
  const labels = days.map((item, index) => (index % stride === 0 || index === days.length - 1)
    ? `<text class="trend-axis-label" x="${xAt(index)}" y="${height - 7}" text-anchor="middle">${nutritionEscape(nutritionDateLabel(item.date))}</text>` : '').join('');
  const markers = days.map((item, index) => `<circle class="trend-point" cx="${xAt(index)}" cy="${yAt(item[nutritionTrendMetric])}" r="3.5"><title>${nutritionEscape(nutritionDateLabel(item.date, { weekday: 'long', month: 'long', day: 'numeric' }))}: ${nutritionNumber(item[nutritionTrendMetric], 1)} ${metricUnit}</title></circle>`).join('');
  $('#nutrition-trend-chart').setAttribute('aria-label', `Daily ${metricLabel.toLowerCase()} compared with target`);
  $('#nutrition-trend-chart').innerHTML = `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">${grid}<line class="trend-goal" x1="${left}" x2="${width - right}" y1="${goalY}" y2="${goalY}"><title>Daily target: ${nutritionNumber(metricTarget, 1)} ${metricUnit}</title></line><polyline class="trend-line" points="${points}"/>${markers}${labels}</svg>`;
}

function renderDiaryEntries(entries, date) {
  $('#diary-selected-date').textContent = nutritionDateLabel(date, { month: 'long', day: 'numeric', year: 'numeric' });
  $('#diary-entry-count').textContent = `${entries.length} ${entries.length === 1 ? 'entry' : 'entries'}`;
  $('#diary-entry-list').innerHTML = entries.length ? entries.map(entry =>
    `<article class="diary-entry-row" data-entry-id="${entry.id}"><div class="diary-entry-main"><span class="diary-food-emoji" aria-hidden="true">${nutritionEscape(entry.emoji)}</span><div><div class="diary-entry-name">${nutritionEscape(entry.food_name)}</div><div class="diary-entry-meta">${nutritionEscape(entry.meal_label)} · ${nutritionNumber(entry.grams, 1)} g · P ${nutritionNumber(entry.protein, 1)} g · C ${nutritionNumber(entry.carbohydrates, 1)} g · F ${nutritionNumber(entry.fat, 1)} g</div></div></div><div class="diary-entry-kcal">${nutritionNumber(entry.calories)} kcal<small>serving total</small></div><div class="diary-entry-actions"><label class="visually-hidden" for="entry-grams-${entry.id}">Serving size in grams for ${nutritionEscape(entry.food_name)}</label><input id="entry-grams-${entry.id}" type="number" min="1" max="5000" step="1" value="${nutritionNumber(entry.grams, 1)}" data-entry-grams="${entry.id}"><button type="button" data-entry-save="${entry.id}">Save</button><button type="button" class="delete-entry" data-entry-delete="${entry.id}" aria-label="Delete ${nutritionEscape(entry.food_name)} entry">Delete</button></div></article>`
  ).join('') : '<div class="diary-empty">No foods logged for this date yet. Add a food to start your record.</div>';
}

async function refreshNutritionDashboard() {
  if (!nutritionDateInput) return;
  const requestNumber = ++nutritionRequestNumber;
  nutritionSelectedDate = nutritionDateInput.value || localDateString(new Date());
  showNutritionError('');
  try {
    const params = new URLSearchParams({ date: nutritionSelectedDate, period: nutritionPeriod });
    const data = await nutritionApi(`/api/nutrition/dashboard/?${params}`);
    if (requestNumber !== nutritionRequestNumber) return;
    nutritionDashboard = data;
    renderNutritionFoods(data.foods);
    setNutritionTargets(data.targets);
    renderDailyNutrition(data);
    renderNutritionReports(data);
    renderDiaryEntries(data.entries, data.date);
    document.querySelectorAll('[data-nutrition-period]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.nutritionPeriod === nutritionPeriod));
    });
  } catch (error) {
    if (requestNumber === nutritionRequestNumber) showNutritionError(error.message || 'Could not load nutrition records.');
  }
}

nutritionDateInput.value = nutritionSelectedDate;
nutritionDateInput.addEventListener('change', refreshNutritionDashboard);
$('#nutrition-previous-day').addEventListener('click', () => {
  const day = new Date(`${nutritionDateInput.value}T12:00:00`);
  day.setDate(day.getDate() - 1);
  nutritionDateInput.value = localDateString(day);
  refreshNutritionDashboard();
});
$('#nutrition-next-day').addEventListener('click', () => {
  const day = new Date(`${nutritionDateInput.value}T12:00:00`);
  day.setDate(day.getDate() + 1);
  nutritionDateInput.value = localDateString(day);
  refreshNutritionDashboard();
});
document.querySelectorAll('[data-nutrition-period]').forEach(button => button.addEventListener('click', () => {
  nutritionPeriod = button.dataset.nutritionPeriod;
  refreshNutritionDashboard();
}));
document.querySelectorAll('[data-trend-metric]').forEach(button => button.addEventListener('click', () => {
  nutritionTrendMetric = button.dataset.trendMetric;
  if (nutritionDashboard) renderNutritionReports(nutritionDashboard);
}));

$('#diary-entry-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form).entries());
  data.date = nutritionDateInput.value;
  try {
    await nutritionApi('/api/nutrition/entries/', { method: 'POST', body: JSON.stringify(data) });
    form.elements.grams.value = '100';
    await refreshNutritionDashboard();
    showToast('Food added to your diary.');
  } catch (error) { showNutritionError(error.message || 'Could not add this food.'); }
});

$('#nutrition-target-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    const result = await nutritionApi('/api/nutrition/targets/', { method: 'PATCH', body: JSON.stringify(data) });
    setNutritionTargets(result.targets);
    await refreshNutritionDashboard();
    showToast('Nutrition targets saved.');
  } catch (error) { showNutritionError(error.message || 'Could not save your targets.'); }
});

$('#diary-entry-list').addEventListener('click', async event => {
  const saveButton = event.target.closest('[data-entry-save]');
  const deleteButton = event.target.closest('[data-entry-delete]');
  const button = saveButton || deleteButton;
  if (!button) return;
  const entryId = button.dataset.entrySave || button.dataset.entryDelete;
  try {
    if (deleteButton) {
      await nutritionApi(`/api/nutrition/entries/${entryId}/`, { method: 'DELETE' });
      showToast('Diary entry deleted.');
    } else {
      const input = $(`[data-entry-grams="${entryId}"]`);
      if (!input.reportValidity()) return;
      await nutritionApi(`/api/nutrition/entries/${entryId}/`, {
        method: 'PATCH', body: JSON.stringify({ grams: input.value })
      });
      showToast('Diary entry updated.');
    }
    await refreshNutritionDashboard();
  } catch (error) { showNutritionError(error.message || 'Could not update this diary entry.'); }
});

function activatePanel(panelId, updateHistory = true) {
  if (!pagePanelIds.has(panelId)) return;
  pagePanels.forEach(panel => { panel.hidden = panel.dataset.panel !== panelId; });
  navigationLinks.forEach(link => {
    const isCurrent = link.dataset.section === panelId;
    link.classList.toggle('active', isCurrent);
    if (isCurrent) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const activeLink = navigationLinks.find(link => link.dataset.section === panelId);
  $('#current-page').textContent = activeLink ? activeLink.textContent.trim() : 'Dashboard';
  if (updateHistory && window.location.hash !== `#${panelId}`) {
    window.history.pushState({ panelId }, '', `#${panelId}`);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  $('#sidebar').classList.remove('open');
  document.body.classList.remove('mobile-nav-open');
  if (window.innerWidth <= 800) {
    updateSidebarToggle(!document.body.classList.contains('sidebar-collapsed'));
    mobileMenuToggle?.focus();
  }
  applyLanguage();
  if (panelId === 'nutrition-analysis') refreshNutritionDashboard();
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  const panelId = link.getAttribute('href').slice(1);
  if (!pagePanelIds.has(panelId)) return;
  event.preventDefault();
  activatePanel(panelId);
});

window.addEventListener('popstate', () => {
  const hashPanel = window.location.hash.slice(1) || 'dashboard';
  activatePanel(hashPanel === 'results' ? 'nutrition-analysis' : hashPanel, false);
});
const mobileMenuToggle = $('#menu-toggle');
const sidebarToggle = $('#sidebar-toggle');
const sidebar = $('#sidebar');
function updateSidebarToggle(isExpanded) {
  const desktopLabel = isExpanded ? 'Collapse' : 'Expand';
  const mobileExpanded = sidebar.classList.contains('open');
  const mobileLabel = mobileExpanded ? 'Close navigation' : 'Open navigation';
  sidebarToggle.querySelector('.sidebar-toggle-icon path').setAttribute('d', isExpanded
    ? 'M14 6l-6 6 6 6'
    : 'M10 6l6 6-6 6');
  sidebarToggle.querySelector('.sidebar-toggle-label').textContent = desktopLabel;
  sidebarToggle.dataset.mode = 'desktop';
  sidebarToggle.setAttribute('aria-expanded', String(isExpanded));
  sidebarToggle.setAttribute('aria-label', desktopLabel);
  sidebarToggle.setAttribute('title', desktopLabel);
  mobileMenuToggle.querySelector('span').textContent = mobileExpanded ? '×' : '☰';
  mobileMenuToggle.dataset.mode = 'mobile';
  mobileMenuToggle.setAttribute('aria-expanded', String(mobileExpanded));
  mobileMenuToggle.setAttribute('aria-label', mobileLabel);
  mobileMenuToggle.setAttribute('title', mobileLabel);
  applyLanguage();
}

updateSidebarToggle(!document.body.classList.contains('sidebar-collapsed'));
const initialPanel = window.location.hash.slice(1);
activatePanel(initialPanel === 'results' ? 'nutrition-analysis' : (pagePanelIds.has(initialPanel) ? initialPanel : 'dashboard'), false);
window.addEventListener('resize', () => {
  if (window.innerWidth > 800) {
    sidebar.classList.remove('open');
    document.body.classList.remove('mobile-nav-open');
  }
  updateSidebarToggle(!document.body.classList.contains('sidebar-collapsed'));
});
sidebarToggle.addEventListener('click', () => {
  const isCollapsed = document.body.classList.toggle('sidebar-collapsed');
  updateSidebarToggle(!isCollapsed);
});
mobileMenuToggle.addEventListener('click', () => {
  const isOpen = sidebar.classList.toggle('open');
  document.body.classList.toggle('mobile-nav-open', isOpen);
  updateSidebarToggle(!document.body.classList.contains('sidebar-collapsed'));
});
document.addEventListener('click', event => {
  if (window.innerWidth <= 800 && !event.target.closest('#sidebar') && !event.target.closest('#menu-toggle')) {
    sidebar.classList.remove('open');
    document.body.classList.remove('mobile-nav-open');
    updateSidebarToggle(!document.body.classList.contains('sidebar-collapsed'));
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sidebar.classList.contains('open')) {
    sidebar.classList.remove('open');
    document.body.classList.remove('mobile-nav-open');
    updateSidebarToggle(!document.body.classList.contains('sidebar-collapsed'));
    mobileMenuToggle.focus();
  }
});
const themeToggle = $('#theme-toggle');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
function setTheme(isDark, save = true) {
  document.body.classList.toggle('dark-theme', isDark);
  themeToggle.setAttribute('aria-checked', String(isDark));
  themeToggle.setAttribute('aria-label', translateText('Dark theme'));
  $('.theme-toggle-icon').textContent = isDark ? '\u2600' : '\u263e';
  $('.theme-toggle-label').textContent = translateText(isDark ? 'Light' : 'Dark');
  if (themeColorMeta) themeColorMeta.setAttribute('content', isDark ? '#141c17' : '#f6f8f5');
  if (save) {
    try { window.localStorage.setItem('dietwise-theme', isDark ? 'dark' : 'light'); } catch { /* Storage may be disabled in private browsing. */ }
  }
  applyLanguage();
}

let savedTheme = null;
try { savedTheme = window.localStorage && window.localStorage.getItem('dietwise-theme'); } catch { /* Use the system theme if storage is unavailable. */ }
let hasSavedTheme = savedTheme === 'dark' || savedTheme === 'light';
const systemTheme = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
setTheme(savedTheme === 'dark' || (!hasSavedTheme && Boolean(systemTheme && systemTheme.matches)), false);
if (systemTheme) {
  const followSystemTheme = event => { if (!hasSavedTheme) setTheme(event.matches, false); };
  if (systemTheme.addEventListener) systemTheme.addEventListener('change', followSystemTheme);
  else if (systemTheme.addListener) systemTheme.addListener(followSystemTheme);
}
themeToggle.addEventListener('click', () => {
  hasSavedTheme = true;
  setTheme(!document.body.classList.contains('dark-theme'));
});

$('#water-count').textContent = waterCount;
render();
