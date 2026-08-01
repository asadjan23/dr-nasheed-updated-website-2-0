import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionReveal from "@/components/SectionReveal";
import { ArrowRight, Clock, User, Calendar } from "lucide-react";
import drPhoto from "@/assets/dr-waheed.jpg";
import blogHeartDisease from "@/assets/blog-heart-disease.jpg";
import blogBloodPressure from "@/assets/blog-blood-pressure.jpg";
import blogAngioplasty from "@/assets/blog-angioplasty-bypass.jpg";
import serviceEcg from "@/assets/service-ecg.jpg";
import serviceBp from "@/assets/service-bp.jpg";
import serviceEcho from "@/assets/service-echo.jpg";

const blogData: Record<string, {
  title: string; image: string; date: string; readTime: string;
  content: { type: "p" | "h2" | "h3" | "img" | "highlight" | "list"; text?: string; src?: string; alt?: string; items?: string[] }[];
}> = {
  "early-signs-of-heart-disease": {
    title: "Early Signs of Heart Disease You Should Never Ignore",
    image: "https://images.pexels.com/photos/7974/pexels-photo.jpg?w=1200&h=600&fit=crop",
    date: "March 15, 2026",
    readTime: "10 min read",
    content: [
      { type: "p", text: "Heart disease remains the leading cause of death worldwide, claiming millions of lives each year. The good news? Early detection and intervention can dramatically change the outcome. As a cardiologist with over 10 years of experience treating hundreds of heart disease patients, I've witnessed firsthand how awareness of early warning signs can quite literally save lives. Many patients who survived serious cardiac events told me they had noticed subtle symptoms weeks or even months before their incident." },
      { type: "h2", text: "Why Early Detection Matters" },
      { type: "p", text: "Heart disease develops silently in many cases. By the time severe symptoms appear, significant damage may have already occurred. This is why recognizing early warning signs is absolutely critical. The cardiovascular system sends us signals—we just need to listen and act." },
      { type: "h2", text: "The 5 Most Important Warning Signs" },
      { type: "highlight", text: "These 5 warning signs should NEVER be ignored: Chest discomfort or pressure, Shortness of breath, Unusual fatigue, Dizziness or lightheadedness, and Irregular or racing heartbeat." },
      { type: "h3", text: "1. Chest Discomfort or Pressure" },
      { type: "p", text: "This is the most common sign of heart trouble. The discomfort may feel like pressure, tightness, squeezing, or heaviness in the center of your chest. It can occur when you're resting or during physical activity, and typically lasts for several minutes. Many people describe it as an elephant sitting on their chest. Don't mistake this for indigestion or muscle strain—when in doubt, seek medical attention immediately." },
      { type: "img", src: "https://media.sciencephoto.com/image/m8720382/800wm/M8720382.jpg", alt: "ECG monitoring showing heart rhythm patterns" },
      { type: "h3", text: "2. Shortness of Breath" },
      { type: "p", text: "If you find yourself breathless during activities that previously felt easy, or if you experience unexplained shortness of breath while sitting or lying down, this could indicate reduced blood flow to your heart and lungs. This symptom often accompanies chest discomfort but can also occur independently. Pay special attention if shortness of breath is accompanied by sweating or anxiety." },
      { type: "h3", text: "3. Unusual Fatigue" },
      { type: "p", text: "Many people dismiss extreme tiredness as just a busy lifestyle or poor sleep. However, unusual or unexplained fatigue—especially if it comes on suddenly or worsens over time—can be an early sign of heart disease. This fatigue is often different from normal tiredness; it doesn't improve with rest and may be accompanied by a general sense of weakness." },
      { type: "h3", text: "4. Dizziness and Lightheadedness" },
      { type: "p", text: "Feeling dizzy, faint, or lightheaded—especially during physical activity or after standing up quickly—can indicate that your heart isn't pumping blood effectively to your brain. This symptom requires immediate attention, particularly if it's accompanied by chest pain or shortness of breath." },
      { type: "h3", text: "5. Irregular or Racing Heartbeat" },
      { type: "p", text: "A sudden awareness of your heartbeat, feeling like it's racing, skipping beats, or fluttering irregularly can be alarming. While occasional heart palpitations are usually harmless, persistent irregularities could indicate arrhythmia or other serious conditions requiring evaluation." },
      { type: "h2", text: "Risk Factors You Should Know About" },
      { type: "p", text: "Certain factors increase your risk of developing heart disease. These include:" },
      { type: "list", items: ["High blood pressure (hypertension)", "High cholesterol levels", "Smoking and tobacco use", "Obesity and overweight", "Physical inactivity and sedentary lifestyle", "Family history of heart disease", "Diabetes", "Chronic stress", "Poor diet high in sodium and saturated fats"] },
      { type: "h2", text: "When to Seek Emergency Care" },
      { type: "highlight", text: "Call emergency services immediately if you experience: Severe chest pain or pressure, Chest pain radiating to your arm, neck, or jaw, Shortness of breath with chest pain, Sudden weakness, Fainting or loss of consciousness." },
      { type: "h2", text: "Prevention: Your Best Defense" },
      { type: "p", text: "The most effective strategy against heart disease is prevention. Here are evidence-based steps to protect your heart:" },
      { type: "h3", text: "Lifestyle Modifications" },
      { type: "list", items: ["Maintain a heart-healthy diet rich in fruits, vegetables, and whole grains", "Exercise regularly—at least 150 minutes of moderate activity per week", "Quit smoking if you smoke; it's the single biggest modifiable risk factor", "Manage stress through meditation, yoga, or other relaxation techniques", "Get 7-9 hours of quality sleep each night", "Maintain a healthy weight", "Limit alcohol consumption", "Control blood pressure and cholesterol levels"] },
      { type: "h3", text: "Regular Screening" },
      { type: "p", text: "Adults over 40, or those with risk factors, should have annual cardiac check-ups. This may include blood tests, blood pressure measurement, and sometimes an EKG or stress test. Early screening can detect problems before symptoms develop." },
      { type: "h2", text: "What to Expect at Your Cardiologist Visit" },
      { type: "p", text: "During your first cardiac evaluation, your doctor will take a detailed medical history, perform a physical examination, and may order diagnostic tests like an ECG, echocardiogram, or stress test. These tests help assess your heart function and identify any abnormalities. Don't hesitate to ask questions—understanding your cardiac health is crucial." },
      { type: "img", src: "https://trocaire.edu/academics/wp-content/uploads/sites/2/2021/08/PFI_Echocardiography_1200x600.jpg", alt: "Echocardiography ultrasound examination" },
      { type: "h2", text: "The Bottom Line" },
      { type: "highlight", text: "Your heart health is your wealth. Listen to your body, know the warning signs, manage your risk factors, and don't delay seeking medical attention if something feels wrong. Early intervention can prevent serious complications and save your life." },
    ],
  },
  "high-blood-pressure-guide": {
    title: "Complete Guide to Managing High Blood Pressure",
    image: "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?w=1200&h=600&fit=crop",
    date: "March 8, 2026",
    readTime: "12 min read",
    content: [
      { type: "p", text: "Hypertension, commonly known as high blood pressure, affects nearly one billion people worldwide and is responsible for more deaths than any other risk factor. Often called the 'silent killer' because it typically has no symptoms, high blood pressure can quietly damage your heart, kidneys, and blood vessels for years. The good news? With proper management through lifestyle changes and medication when necessary, you can control hypertension and significantly reduce your risk of heart attack, stroke, and other complications." },
      { type: "h2", text: "Understanding Blood Pressure: The Basics" },
      { type: "p", text: "Blood pressure is the force of blood pushing against the walls of your arteries as your heart pumps. It's measured in two numbers: systolic (the top number) representing pressure when your heart beats, and diastolic (the bottom number) representing pressure when your heart rests between beats. These measurements are expressed in millimeters of mercury (mmHg)." },
      { type: "h3", text: "Blood Pressure Categories" },
      { type: "list", items: ["Normal: Less than 120/80 mmHg", "Elevated: Systolic 120-129 and Diastolic less than 80", "Stage 1 Hypertension: Systolic 130-139 or Diastolic 80-89", "Stage 2 Hypertension: Systolic 140 or higher or Diastolic 90 or higher", "Hypertensive Crisis: Systolic higher than 180 and/or Diastolic higher than 120"] },
      { type: "highlight", text: "Nearly half of all adults with high blood pressure DON'T know they have it because there are often NO symptoms. This is why regular monitoring is absolutely essential!" },
      { type: "img", src: "https://www.ntibd.com/assets_front/images/blog/d73961d9609b0ecc164f07ac4dfd1a1b.jpg", alt: "Blood pressure measurement and monitoring" },
      { type: "h2", text: "What Causes High Blood Pressure?" },
      { type: "p", text: "High blood pressure can develop due to various factors, which are often divided into two categories:" },
      { type: "h3", text: "Primary (Essential) Hypertension" },
      { type: "p", text: "About 90% of high blood pressure cases fall into this category, where no specific cause can be identified. Contributing factors include age, genetics, obesity, inactivity, poor diet, stress, and excessive alcohol consumption." },
      { type: "h3", text: "Secondary Hypertension" },
      { type: "p", text: "This type results from an underlying condition such as kidney disease, thyroid problems, sleep apnea, adrenal gland disorders, or certain medications. Addressing the underlying condition often helps normalize blood pressure." },
      { type: "h2", text: "Powerful Lifestyle Changes That Really Work" },
      { type: "h3", text: "1. The DASH Diet – Proven to Lower BP by 11 mmHg" },
      { type: "p", text: "The DASH (Dietary Approaches to Stop Hypertension) diet is specifically designed to lower blood pressure. Focus on consuming plenty of fruits, vegetables, whole grains, lean proteins, and low-fat dairy products. Severely limit sodium intake to under 2,300mg daily, or ideally below 1,500mg for better results. Reduce processed foods, sugary beverages, and red meat." },
      { type: "h3", text: "2. Regular Physical Activity – Lower BP by 5-8 mmHg" },
      { type: "p", text: "Aim for at least 150 minutes of moderate-intensity aerobic activity per week, such as brisk walking, swimming, or cycling. Even moderate exercise can make a significant difference. Strength training 2-3 times per week also helps lower blood pressure and improves overall cardiovascular health." },
      { type: "h3", text: "3. Weight Management" },
      { type: "p", text: "If you're overweight, losing just 5-10% of your body weight can help lower blood pressure. Extra weight forces your heart to work harder, increasing blood pressure. A combination of healthy eating and regular exercise is most effective." },
      { type: "h3", text: "4. Stress Reduction" },
      { type: "p", text: "Chronic stress elevates blood pressure. Practice relaxation techniques such as meditation, deep breathing exercises, yoga, or tai chi for at least 15-20 minutes daily. Regular practice can lower systolic blood pressure by 5-7 mmHg." },
      { type: "h3", text: "5. Limit Alcohol and Quit Smoking" },
      { type: "p", text: "Excessive alcohol consumption raises blood pressure. Limit to no more than 1-2 drinks per day. Smoking constricts blood vessels and increases blood pressure; quitting is one of the best things you can do for your cardiovascular health." },
      { type: "h3", text: "6. Increase Potassium Intake" },
      { type: "p", text: "Potassium helps counteract sodium's effects on blood pressure. Good sources include bananas, sweet potatoes, spinach, beans, and avocados. However, consult your doctor if you have kidney problems." },
      { type: "h2", text: "When Medication Becomes Necessary" },
      { type: "p", text: "If lifestyle changes alone aren't sufficient after 3-6 months, your doctor may prescribe antihypertensive medication. Several classes of medications are available:" },
      { type: "list", items: ["ACE Inhibitors and ARBs – Relax blood vessels", "Calcium Channel Blockers – Slow heart rate and dilate arteries", "Diuretics – Help kidneys eliminate sodium and water", "Beta-Blockers – Reduce heart rate and force of contraction", "Alpha-Blockers – Relax muscles in artery walls"] },
      { type: "highlight", text: "Important: Never stop taking prescribed blood pressure medication without consulting your doctor, even if you're feeling fine. High blood pressure has no symptoms, so you might not notice if it's not controlled." },
      { type: "h2", text: "Home Blood Pressure Monitoring" },
      { type: "p", text: "Regular home monitoring helps track your blood pressure trends and medication effectiveness. Get an automated home monitor with an arm cuff (avoid wrist monitors as they're less accurate). Take readings at the same time each day, in the morning before medication and in the evening, after sitting quietly for 5 minutes. Keep a log to share with your doctor." },
      { type: "h2", text: "Long-Term Complications of Uncontrolled Hypertension" },
      { type: "p", text: "If left untreated, high blood pressure can lead to serious health complications. Understanding these risks emphasizes the importance of management:" },
      { type: "list", items: ["Heart attack and heart failure", "Stroke and brain hemorrhage", "Kidney disease and failure", "Vision problems and blindness", "Cognitive decline and dementia", "Sexual dysfunction"] },
      { type: "img", src: "https://media.sciencephoto.com/image/m8720382/800wm/M8720382.jpg", alt: "Cardiac health monitoring" },
      { type: "h2", text: "Your Action Plan" },
      { type: "highlight", text: "Start TODAY: Check your blood pressure, adopt the DASH diet, start exercising 30 minutes daily, manage stress, quit smoking if applicable, and schedule a doctor's appointment if your BP is elevated." },
    ],
  },
  "angioplasty-vs-bypass": {
    title: "Angioplasty vs Bypass Surgery: Which Is Right for You?",
    image: "https://images.pexels.com/photos/4173212/pexels-photo-4173212.jpeg?w=1200&h=600&fit=crop",
    date: "February 28, 2026",
    readTime: "11 min read",
    content: [
      { type: "p", text: "When coronary arteries become severely blocked by plaque buildup, blood flow to the heart muscle is reduced, potentially causing heart attacks. Two major procedures can restore blood flow: angioplasty with stenting (PCI) and coronary artery bypass grafting (CABG). Both have proven benefits, but choosing between them requires careful consideration of your specific situation, the extent of blockages, and other health factors. As a cardiologist who has performed hundreds of both procedures, I'll help you understand the key differences." },
      { type: "h2", text: "Angioplasty (PCI): Minimally Invasive Solution" },
      { type: "p", text: "Percutaneous Coronary Intervention, commonly called angioplasty or PCI, is a catheter-based procedure that has revolutionized heart disease treatment. Through a small puncture in the wrist or groin, a thin catheter is carefully threaded into the blocked coronary artery." },
      { type: "h3", text: "How the Procedure Works" },
      { type: "p", text: "Once the catheter reaches the blockage, a balloon at its tip is inflated to compress the plaque against the artery wall, widening the channel for blood flow. In modern practice, a stent (tiny metal mesh tube) is placed to keep the artery open permanently. Drug-eluting stents release medication that helps prevent restenosis (re-narrowing) of the artery." },
      { type: "h3", text: "Advantages of Angioplasty" },
      { type: "list", items: ["Minimally invasive—only a small incision needed", "Shorter hospital stay—usually 1 day or outpatient", "Faster recovery—return to normal activities in 1-2 weeks", "Less pain and trauma to the body", "Lower mortality rate for single-vessel disease", "Can be performed as emergency procedure", "Multiple stents can be placed during one session"] },
      { type: "h3", text: "Limitations and Considerations" },
      { type: "list", items: ["May not be suitable for complex, multi-vessel disease", "Higher restenosis rate without stents (~30-40%)", "Drug-eluting stents require long-term antiplatelet therapy", "May need repeat procedures if re-narrowing occurs", "Less effective for chronic total occlusions", "Success depends on lesion characteristics"] },
      { type: "img", src: "https://alnoordiagnostic.com/wp-content/uploads/2025/04/CT-Coronary-Angiography-thumbnail.jpg", alt: "CT coronary angiography imaging" },
      { type: "h2", text: "Bypass Surgery (CABG): Open-Heart Approach" },
      { type: "p", text: "Coronary Artery Bypass Grafting is an open-heart surgical procedure where the surgeon creates a new pathway around blocked arteries using healthy blood vessels harvested from other parts of the body, typically from the legs, chest wall, or arm." },
      { type: "h3", text: "How the Procedure Works" },
      { type: "p", text: "The breastbone is opened to access the heart, and the patient is placed on a heart-lung machine that temporarily takes over circulation. Healthy vessels are sewn above and below the blockage to restore blood flow. Multiple blockages can be bypassed in a single surgery (triple, quadruple, or even quintuple bypass). After surgery, the chest is closed with wires, which remain permanent." },
      { type: "h3", text: "Advantages of Bypass Surgery" },
      { type: "list", items: ["More definitive long-term solution", "Better outcomes for multi-vessel disease", "Excellent for patients with diabetes", "Effective for chronic total occlusions", "Addresses multiple blockages comprehensively", "Longer graft longevity (vein grafts last 8-10 years, artery grafts 10-15+ years)", "Lower rate of repeated procedures"] },
      { type: "h3", text: "Limitations and Considerations" },
      { type: "list", items: ["Major open-heart surgery with significant risks", "Longer hospital stay—usually 5-7 days", "Longer recovery period—6-12 weeks for full recovery", "More pain and trauma compared to PCI", "Risk of cognitive changes post-surgery (post-op delirium)", "Surgical scarring and permanent chest wound", "General anesthesia risks", "Requires stopping certain medications before surgery"] },
      { type: "h2", text: "Head-to-Head Comparison" },
      { type: "highlight", text: "Both procedures are effective, but choice depends on: Number and location of blockages, Severity of blockages, Left ventricular function, Presence of diabetes, Chronic kidney disease, and Overall health status." },
      { type: "h3", text: "Recovery Comparison" },
      { type: "p", text: "Angioplasty patients typically return to normal activities within 1-2 weeks, whereas bypass patients require 6-12 weeks. Angioplasty patients might experience mild groin discomfort, while bypass patients deal with chest wound healing and soreness for several weeks. Both require cardiac rehabilitation for optimal outcomes." },
      { type: "img", src: "https://drraghu.com/wp-content/uploads/2023/06/AdobeStock_357738659-1.jpeg", alt: "Heart intervention procedures" },
      { type: "h2", text: "Special Considerations" },
      { type: "h3", text: "For Diabetic Patients" },
      { type: "p", text: "Studies show that diabetic patients with multi-vessel disease have better long-term outcomes with bypass surgery rather than angioplasty, though advances in stent technology are narrowing this gap." },
      { type: "h3", text: "For Single Vessel Disease" },
      { type: "p", text: "Angioplasty is typically the preferred first-line treatment for single-vessel disease due to its minimally invasive nature and excellent outcomes." },
      { type: "h3", text: "For Complex Disease" },
      { type: "p", text: "Complex anatomy with multiple blockages, especially in patients with poor left ventricular function, often necessitates surgical consultation for bypass evaluation." },
      { type: "h2", text: "What Happens After the Procedure?" },
      { type: "h3", text: "Post-Angioplasty" },
      { type: "p", text: "You'll take dual antiplatelet therapy (aspirin plus another agent like clopidogrel) for at least 6-12 months to prevent stent thrombosis. Regular follow-up stress tests or imaging may be recommended. Most patients resume normal activities within 1-2 weeks but should avoid strenuous exercise initially." },
      { type: "h3", text: "Post-Bypass" },
      { type: "p", text: "Recovery is more gradual. You'll participate in cardiac rehabilitation, gradually increase activity, and take multiple cardiac medications. The permanent sternal wires require ongoing precautions against heavy lifting. Complete recovery takes 8-12 weeks, though some patients feel residual fatigue for months." },
      { type: "h2", text: "Making Your Decision" },
      { type: "highlight", text: "The choice between angioplasty and bypass isn't one-size-fits-all. Work closely with your cardiologist and cardiac surgeon to evaluate your unique situation—blockage characteristics, overall health, risk factors, and personal preferences—to determine the best approach for your long-term heart health." },
      { type: "p", text: "Remember, the goal of both procedures is the same: restore adequate blood flow to your heart muscle, relieve symptoms, and prevent heart attacks. Modern medicine offers you excellent options. Trust your medical team, ask questions, and take an active role in your cardiac care decision." },
    ],
  },
  "cholesterol-myths-facts": {
    title: "Cholesterol Myths & Facts: What You Really Need to Know",
    image: "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?w=1200&h=600&fit=crop",
    date: "March 10, 2026",
    readTime: "12 min read",
    content: [
      { type: "p", text: "Cholesterol is one of the most misunderstood aspects of heart health. Many people believe all cholesterol is harmful, but the truth is more nuanced. Understanding the difference between HDL and LDL cholesterol, along with other lipid markers, is crucial for protecting your cardiovascular health. After treating thousands of patients with cholesterol-related issues, I've seen firsthand how misinformation leads to poor decisions and unnecessary health complications." },
      { type: "h2", text: "Myth #1: All Cholesterol is Bad" },
      { type: "p", text: "FACT: Your body needs cholesterol to function. It's essential for producing hormones, vitamin D, and bile acids. The problem isn't cholesterol itself—it's having the wrong types and levels. HDL cholesterol (good) helps remove LDL from arteries, while LDL (bad) can accumulate in artery walls, leading to plaque formation and narrowing. Think of HDL as a cleanup crew and LDL as debris." },
      { type: "highlight", text: "The goal isn't zero cholesterol—it's optimal balance: HDL above 60 mg/dL, LDL below 100 mg/dL, and triglycerides below 150 mg/dL." },
      { type: "h2", text: "Myth #2: Eating Cholesterol Raises Blood Cholesterol" },
      { type: "p", text: "FACT: While dietary cholesterol plays a role, the bigger culprit is saturated and trans fats. Your liver produces most of your blood cholesterol (about 80%), which means genetics plays a significant role. You could eat perfectly and still have high cholesterol if your liver is genetically predisposed to produce excessive amounts. Focus on reducing saturated fats (found in red meat, butter, and full-fat dairy), increasing fiber, and choosing lean proteins." },
      { type: "h3", text: "The Real Dietary Culprits" },
      { type: "list", items: ["Saturated fats: Raise LDL cholesterol significantly", "Trans fats: Increase LDL while decreasing HDL (worst offender)", "Refined carbohydrates: Increase triglycerides", "Processed foods: Contain hidden saturated and trans fats", "Excessive sugar: Raises triglycerides and inflammation"] },
      { type: "h2", text: "Myth #3: High Cholesterol Has Symptoms" },
      { type: "p", text: "FACT: High cholesterol is completely silent. There are NO symptoms—many people have dangerously high cholesterol for years without knowing it. This is why regular screening is absolutely essential. Even if you feel perfectly healthy, your cholesterol could be damaging your arteries." },
      { type: "h2", text: "Understanding Your Lipid Panel: Complete Breakdown" },
      { type: "h3", text: "Total Cholesterol" },
      { type: "p", text: "The sum of all cholesterol in your blood. Desirable is less than 200 mg/dL. However, this number alone isn't sufficient for assessment since it combines good and bad cholesterol." },
      { type: "h3", text: "LDL Cholesterol (Bad)" },
      { type: "p", text: "LDL penetrates artery walls and causes inflammation and plaque buildup. Optimal is less than 100 mg/dL. If you have heart disease or multiple risk factors, your doctor may recommend below 70 mg/dL. Higher LDL directly correlates with increased heart attack risk." },
      { type: "h3", text: "HDL Cholesterol (Good)" },
      { type: "p", text: "HDL acts as a protective factor, removing LDL from arteries and transporting it to the liver for elimination. Higher is better—60 mg/dL or above is protective. Low HDL (below 40 mg/dL in men, 50 in women) is an independent risk factor for heart disease." },
      { type: "h3", text: "Triglycerides" },
      { type: "p", text: "Another type of fat in your blood. Normal is less than 150 mg/dL. Elevated triglycerides often accompany low HDL and increase cardiovascular risk. They're particularly sensitive to sugar and alcohol consumption." },
      { type: "h3", text: "VLDL and Non-HDL Cholesterol" },
      { type: "p", text: "VLDL (very low-density lipoprotein) carries triglycerides and can be calculated from triglycerides. Non-HDL cholesterol includes all potentially harmful particles. These emerging markers help refined risk assessment." },
      { type: "h2", text: "Foods That Really Lower Cholesterol" },
      { type: "p", text: "Instead of focusing on avoiding foods, emphasize cholesterol-lowering options backed by science:" },
      { type: "list", items: ["Oats and barley: Contain beta-glucan soluble fiber that lowers LDL by 5-10%", "Beans and legumes: 6g fiber per cup, proven to lower cholesterol", "Nuts and seeds: Almonds reduce LDL by 7-12%, contain heart-healthy fats", "Fatty fish (salmon, mackerel, sardines): Omega-3s lower triglycerides 25-30%", "Plant stanols/sterols: Lower LDL by 6-15% when consumed daily", "Extra virgin olive oil: Polyphenols reduce inflammation", "Dark chocolate: Flavonoids improve HDL", "Garlic: Compounds may modestly reduce LDL", "Red wine (moderate): Resveratrol may improve HDL"] },
      { type: "img", src: "https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?w=800&h=500&fit=crop", alt: "Healthy heart-friendly foods" },
      { type: "h2", text: "Myth #4: Statins Are Dangerous and Should Be Avoided" },
      { type: "p", text: "FACT: Statins are among the most studied medications ever created, with decades of safety data showing they prevent heart attacks and strokes in high-risk patients. While statins can cause mild side effects (muscle pain in 5-10% of users), the benefits dramatically outweigh risks for most patients. Discuss concerns with your doctor rather than stopping medication unilaterally." },
      { type: "h2", text: "Myth #5: Only Older People Need to Worry About Cholesterol" },
      { type: "p", text: "FACT: Plaque can begin forming in arteries as early as childhood, especially with poor diet and genetics. Young adults should know their cholesterol numbers, and those with family history should screen by age 20. Prevention starting young is far more effective than treating advanced disease later." },
      { type: "highlight", text: "Children with familial hypercholesterolemia can have LDL levels of 300+ mg/dL. Early detection and treatment can prevent heart attacks in their 30s." },
      { type: "h2", text: "Action Steps for Optimal Cholesterol Control" },
      { type: "list", items: ["Get your lipid panel checked—at least every 5 years, more often if abnormal", "Know your numbers and understand what they mean", "Adopt Mediterranean diet principles for long-term compliance", "Exercise regularly: 30 minutes moderate activity 5 days weekly", "Maintain healthy weight through calorie balance, not restriction", "Quit smoking: Smoking directly lowers HDL", "Limit alcohol: More than 2 drinks daily raises triglycerides", "Take prescribed medications consistently—don't skip doses", "Recheck cholesterol 4-12 weeks after starting or changing medications"] },
    ],
  },
  "arrhythmia-guide": {
    title: "Understanding Arrhythmia: Irregular Heartbeat Explained",
    image: "https://images.pexels.com/photos/3808013/pexels-photo-3808013.jpeg?w=1200&h=600&fit=crop",
    date: "March 5, 2026",
    readTime: "12 min read",
    content: [
      { type: "p", text: "An arrhythmia is an irregular heartbeat—when your heart beats too fast, too slow, or with an irregular rhythm. While some arrhythmias are harmless, others require immediate medical attention. Understanding the different types helps you recognize when to seek care. With over 3 million Americans diagnosed with atrial fibrillation alone, arrhythmias are increasingly common and warrant careful attention." },
      { type: "h2", text: "Normal Heart Rate and Rhythm" },
      { type: "p", text: "A normal resting heart rate for adults is 60-100 beats per minute. The heart's electrical system controls this rhythm in an organized, regular pattern. Any deviation from this pattern is technically an arrhythmia, though not all require treatment." },
      { type: "h2", text: "Types of Arrhythmias" },
      { type: "h3", text: "Tachycardia (Fast Heartbeat)" },
      { type: "p", text: "A resting heart rate over 100 beats per minute. Can be caused by fever, exercise, anxiety, hyperthyroidism, or heart disease. Atrial fibrillation (AFib) is the most common type, affecting 2-3% of the population. In AFib, the upper chambers beat chaotically rather than contracting efficiently, increasing stroke risk 5-fold." },
      { type: "list", items: ["Atrial Fibrillation (AFib): Chaotic upper chamber rhythm", "Atrial Flutter: Faster but more organized upper chamber rhythm", "Supraventricular Tachycardia (SVT): Rapid regular rhythm originating above ventricles", "Ventricular Tachycardia (VT): Rapid rhythm originating in ventricles—potentially life-threatening"] },
      { type: "h3", text: "Bradycardia (Slow Heartbeat)" },
      { type: "p", text: "A resting heart rate under 60 beats per minute. While athletes naturally have slower hearts due to superior fitness, sudden slowness can indicate conduction problems. Sick sinus syndrome and heart blocks are common causes requiring pacemakers for symptomatic patients." },
      { type: "h3", text: "Premature Beats" },
      { type: "p", text: "Extra heartbeats that interrupt normal rhythm. Usually originating from the atria (premature atrial contractions/PACs) or ventricles (premature ventricular contractions/PVCs). While usually harmless, frequent occurrences or concerning patterns warrant investigation." },
      { type: "h2", text: "What Causes Arrhythmias?" },
      { type: "h3", text: "Cardiac Causes" },
      { type: "list", items: ["Heart disease and coronary artery blockages", "Heart failure and weakened heart muscle", "Valve disease", "Congenital heart defects", "Inflammation of the heart (myocarditis)", "Previous heart attack with scar tissue"] },
      { type: "h3", text: "Non-Cardiac Causes" },
      { type: "list", items: ["Hyperthyroidism: Excess thyroid hormone accelerates heart rate", "Electrolyte imbalances: Low potassium or magnesium", "Dehydration and fever", "Pulmonary embolism: Blood clot in lung arteries", "Sleep apnea: Disrupted oxygen supply", "Stimulants: Caffeine, energy drinks, cocaine", "Stress and anxiety", "Certain medications and supplements"] },
      { type: "img", src: "https://media.sciencephoto.com/image/m8720382/800wm/M8720382.jpg", alt: "ECG showing abnormal heart rhythm" },
      { type: "h2", text: "Warning Signs You Shouldn't Ignore" },
      { type: "list", items: ["Palpitations: Awareness of heartbeat, fluttering, or pounding sensation", "Dizziness or fainting: Indicates reduced brain blood flow", "Shortness of breath: Suggests inadequate circulation", "Chest pain or discomfort: Could indicate cardiac compromise", "Fatigue or weakness: Unusual tiredness unrelated to activity", "Sweating: Especially with other symptoms", "Syncope: Complete loss of consciousness"] },
      { type: "h2", text: "Diagnostic Testing" },
      { type: "h3", text: "EKG (Electrocardiogram)" },
      { type: "p", text: "Records electrical activity of your heart. Can identify rhythm abnormalities, but must occur during the arrhythmia to capture it." },
      { type: "h3", text: "Holter Monitor" },
      { type: "p", text: "Portable EKG device worn for 24-48 hours to capture intermittent arrhythmias." },
      { type: "h3", text: "Event Monitor" },
      { type: "p", text: "Worn longer (weeks to months) and activated when symptoms occur to record the specific rhythm." },
      { type: "h3", text: "Echocardiogram" },
      { type: "p", text: "Ultrasound to visualize heart structure and function, checking for underlying damage." },
      { type: "h3", text: "Stress Test" },
      { type: "p", text: "Evaluates how arrhythmias respond to exercise." },
      { type: "h2", text: "Treatment Options" },
      { type: "h3", text: "Lifestyle Modifications" },
      { type: "list", items: ["Eliminate caffeine and stimulants", "Reduce stress through meditation and relaxation", "Treat underlying conditions (thyroid, sleep apnea)", "Correct electrolyte imbalances", "Maintain healthy weight", "Limit alcohol—especially binge drinking"] },
      { type: "h3", text: "Medications" },
      { type: "p", text: "Beta-blockers slow heart rate, calcium channel blockers reduce conduction, antiarrhythmic drugs stabilize electrical activity, and anticoagulants prevent strokes in AFib." },
      { type: "h3", text: "Procedures" },
      { type: "p", text: "Ablation uses energy (radiofrequency or cryotherapy) to destroy tissue causing abnormal rhythm. Highly effective for SVT (95%) and AFib (70-80%). Pacemakers regulate too-slow rhythms by delivering electrical impulses." },
      { type: "h3", text: "Implantable Cardioverter-Defibrillator (ICD)" },
      { type: "p", text: "Monitors rhythm and delivers shocks if dangerous arrhythmias develop. Essential for certain high-risk patients." },
      { type: "highlight", text: "Seek EMERGENCY care if arrhythmia is accompanied by chest pain, severe shortness of breath, fainting, or persistent palpitations lasting hours." },
    ],
  },
  "heart-attack-prevention": {
    title: "10 Proven Strategies to Prevent Heart Attack",
    image: "https://images.pexels.com/photos/3962177/pexels-photo-3962177.jpeg?w=1200&h=600&fit=crop",
    date: "March 1, 2026",
    readTime: "14 min read",
    content: [
      { type: "p", text: "Heart attacks claim hundreds of thousands of lives annually, yet many are preventable. By implementing evidence-based strategies, you can dramatically reduce your risk. Here are 10 proven approaches backed by decades of research and my clinical experience treating cardiac patients." },
      { type: "h2", text: "1. Control Your Blood Pressure Aggressively" },
      { type: "p", text: "Hypertension is a major risk factor, affecting 1 in 3 adults. Aim for readings below 120/80 mmHg, or even lower if you have diabetes or kidney disease. For every 10 mmHg reduction in systolic pressure, cardiovascular risk decreases by 20%. Monitor regularly, reduce sodium to under 2,300mg daily, increase potassium intake through foods, exercise, manage stress, and take medications consistently." },
      { type: "h2", text: "2. Manage Cholesterol Levels Scientifically" },
      { type: "p", text: "Keep LDL below 100 mg/dL (below 70 if you have heart disease). Adopt a heart-healthy diet rich in fiber and low in saturated fat, exercise regularly for 30 minutes 5 days weekly, and take statins if recommended. The goal isn't zero cholesterol—it's optimal balance with high HDL (above 60) protecting your arteries." },
      { type: "h2", text: "3. Stop Smoking—Your Most Powerful Action" },
      { type: "p", text: "Smoking is the single largest modifiable risk factor. Within 20 minutes of quitting, heart rate and blood pressure drop. Within 24 hours, heart attack risk decreases. After one year, risk drops 50%, and after 15 years, it normalizes to non-smokers. Secondhand smoke also increases risk 25-30%, so avoid smoky environments. Use pharmacotherapy (nicotine patches, medications like Wellbutrin) combined with behavioral support for best success." },
      { type: "h2", text: "4. Exercise Regularly—Strengthen Your Heart" },
      { type: "p", text: "Aim for 150 minutes of moderate-intensity aerobic activity weekly (30 minutes × 5 days). Brisk walking, cycling, swimming, and dancing all work. Add resistance training 2+ days weekly to build muscle mass and metabolic health. Exercise reduces blood pressure by 5-8 mmHg, improves cholesterol profiles, maintains weight, and reduces depression and stress." },
      { type: "h2", text: "5. Maintain a Healthy Weight" },
      { type: "p", text: "Obesity increases ALL cardiovascular risk factors. Losing just 5-10% of body weight if overweight provides significant benefits: lower blood pressure (approximately 1 mmHg per kg lost), improved lipid profiles, better blood sugar control, and reduced inflammation. Combine modest calorie reduction (500 calories/day achieves 1 lb weekly loss) with increased physical activity." },
      { type: "h2", text: "6. Follow a Heart-Healthy Diet Consistently" },
      { type: "p", text: "The Mediterranean diet is scientifically proven to prevent heart attacks by 30%. Emphasize fruits (antioxidants), vegetables (nitrates and minerals), whole grains (fiber), lean proteins (fish omega-3s), olive oil (polyphenols), and nuts (unsaturated fats). Limit processed foods (hidden sodium and trans fats), added sugars (increase triglycerides), and excessive salt." },
      { type: "list", items: ["Daily vegetables: minimum 3-4 servings", "Fruits: 2-3 servings daily with skin for fiber", "Whole grains: 6+ ounces daily (brown rice, oats, whole wheat bread)", "Lean proteins: fish twice weekly, poultry, legumes", "Healthy fats: olive oil, nuts, avocados", "Dairy: low-fat or fat-free yogurt and milk", "Limit: red meat, butter, cream, processed foods, salt"] },
      { type: "img", src: "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?w=800&h=500&fit=crop", alt: "Heart-healthy Mediterranean diet foods" },
      { type: "h2", text: "7. Manage Diabetes Meticulously" },
      { type: "p", text: "Diabetic patients face 2-4× higher heart attack risk. Maintain HbA1c below 7% through diet, exercise, and medications. Check blood sugar as directed, take medications consistently, and work with your diabetes educator. Tight glycemic control reduces complications by 35-50%." },
      { type: "h2", text: "8. Reduce Stress Through Daily Practice" },
      { type: "p", text: "Chronic stress elevates blood pressure, increases inflammation, triggers arrhythmias, and promotes atherosclerosis. Dedicate 20 minutes daily to stress reduction: meditation (proven to lower blood pressure 5-8 mmHg), yoga, deep breathing exercises, tai chi, or other relaxation techniques. Regular practice rewires your nervous system toward calmer responses." },
      { type: "h2", text: "9. Prioritize Quality Sleep" },
      { type: "p", text: "Aim for 7-9 hours nightly. Sleep deprivation increases heart attack risk by 48% compared to adequate sleepers. During sleep, your cardiovascular system repairs and resets. Poor sleep elevates blood pressure, inflammatory markers, and stress hormones. Maintain consistent sleep schedules, avoid screens 1 hour before bed, keep bedroom cool and dark, and limit caffeine after 2pm." },
      { type: "h2", text: "10. Regular Cardiac Screening" },
      { type: "p", text: "Annual check-ups catch risk factors early. At age 40-50, discuss with your doctor whether you need baseline testing. Those with risk factors may need earlier screening. Depending on your profile, this may include: cholesterol panel, blood pressure check, fasting glucose or HbA1c, EKG, stress test, or coronary calcium scoring." },
      { type: "h3", text: "When to Start Screening" },
      { type: "list", items: ["Age 40+: All adults should know their blood pressure and cholesterol", "Age 20+: Those with family history, diabetes, or smoking history", "Any age: If symptoms develop (chest pain, shortness of breath, palpitations)"] },
      { type: "h2", text: "The Synergistic Effect" },
      { type: "p", text: "The power of prevention multiplies when strategies combine. A person who maintains healthy blood pressure, cholesterol, weight, exercises regularly, doesn't smoke, manages stress, and gets quality sleep reduces heart attack risk by 80% compared to someone with multiple risk factors. Small consistent actions compound into major protection." },
      { type: "highlight", text: "IMPORTANT: If you have a family history of early heart disease, discuss preventive medications (like aspirin, statins) with your doctor even if you don't have high blood pressure or cholesterol currently. Prevention is more effective than treatment." },
    ],
  },
  "stress-heart-health": {
    title: "How Stress Affects Your Heart: The Hidden Connection",
    image: "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?w=1200&h=600&fit=crop",
    date: "February 25, 2026",
    readTime: "12 min read",
    content: [
      { type: "p", text: "Chronic stress is an invisible killer that damages your heart in multiple ways. When stressed, your body releases hormones like cortisol and adrenaline, which increase heart rate, blood pressure, and blood glucose. Over time, this constant activation damages your cardiovascular system. I've seen patients with normal cholesterol and blood pressure suffer heart attacks due to chronic psychological stress—a reminder that heart health is more complex than traditional risk factors alone." },
      { type: "h2", text: "The Stress-Heart Connection: Physiological Mechanisms" },
      { type: "h3", text: "Fight-or-Flight Response" },
      { type: "p", text: "In response to stress, your sympathetic nervous system activates, releasing adrenaline and cortisol. Heart rate increases, blood vessels constrict, and blood pressure rises. This acute response is protective for physical threats, but modern stress triggers this response chronically without resolution." },
      { type: "h3", text: "Increased Inflammation" },
      { type: "p", text: "Chronic stress elevates inflammatory markers (C-reactive protein, IL-6, TNF-alpha) that contribute to plaque buildup in arteries. This accelerates atherosclerosis and increases heart attack risk by 40-50%." },
      { type: "h3", text: "Elevated Blood Pressure" },
      { type: "p", text: "Stress hormones cause blood vessels to constrict, raising pressure and increasing heart workload. Chronic hypertension from stress damages artery walls, promoting plaque formation." },
      { type: "h3", text: "Irregular Heartbeat" },
      { type: "p", text: "Stress can trigger arrhythmias through multiple mechanisms: sympathetic overactivity, electrolyte imbalances, and direct effects on heart muscle. Sudden emotional stress can cause takotsubo cardiomyopathy (broken heart syndrome) with chest pain and temporary heart failure." },
      { type: "h3", text: "Thrombosis Risk" },
      { type: "p", text: "Stress increases blood clotting tendency by elevating platelets and clotting factors. This explains why heart attacks cluster after emotional events—your blood becomes more prone to clotting." },
      { type: "h2", text: "How Stress Damages Your Heart" },
      { type: "h3", text: "Direct Metabolic Effects" },
      { type: "list", items: ["Increased blood glucose and insulin resistance", "Higher triglyceride levels", "Reduced HDL cholesterol", "Accelerated plaque formation", "Increased adrenaline constricting coronary arteries"] },
      { type: "h3", text: "Behavioral Stress Responses" },
      { type: "list", items: ["Poor diet choices (comfort foods high in sugar and fat)", "Increased smoking and alcohol consumption", "Reduced exercise and activity", "Sleep deprivation", "Medication non-compliance"] },
      { type: "img", src: "https://images.pexels.com/photos/3807507/pexels-photo-3807507.jpeg?w=800&h=500&fit=crop", alt: "Stress management and meditation" },
      { type: "h2", text: "Evidence of Stress's Cardiac Impact" },
      { type: "p", text: "Research clearly demonstrates stress's role in heart disease: The 1-2 months following major emotional trauma see a 20-fold increase in sudden cardiac death. Healthcare workers and highly stressed professionals have 40% higher cardiovascular disease rates. Patients with depression (a stress-related condition) have 40% higher mortality after heart attacks. Job stress increases heart attack risk by 23% in those without depression and 75% in those with depression." },
      { type: "h2", text: "Effective Stress Management Techniques" },
      { type: "h3", text: "Mindfulness Meditation: The Science-Backed Winner" },
      { type: "p", text: "Just 20 minutes daily reduces stress by 30% and blood pressure by 5-8 mmHg. Meditation activates parasympathetic nervous system (rest-and-digest), counteracting stress response. Consistent practice reduces anxiety disorders by 40% and depression by 35%." },
      { type: "h3", text: "Regular Exercise: Double Benefit" },
      { type: "p", text: "Releases endorphins (natural mood elevators), reduces cortisol levels by 25-30%, improves sleep, and provides sense of accomplishment. 30 minutes moderate activity 5 days weekly reduces anxiety by 48% and depression by 30%. The combination of cardiovascular improvement PLUS stress reduction makes exercise uniquely powerful." },
      { type: "h3", text: "Yoga: Ancient Meets Modern" },
      { type: "p", text: "Combines physical movement, breathing, and mindfulness. Studies show 8 weeks of yoga reduces blood pressure by 5-7 mmHg, improves cardiovascular function, and reduces anxiety by 35%. Slower, gentler styles (Hatha, Yin) are particularly beneficial for beginners." },
      { type: "h3", text: "Deep Breathing: Immediate Calming" },
      { type: "p", text: "The 4-7-8 breathing technique (inhale 4 counts, hold 7, exhale 8) can be done anywhere, anytime. Activates parasympathetic system and reduces heart rate within minutes. Box breathing (4-4-4-4 pattern) works similarly. Even 5 minutes of conscious breathing reduces anxiety acutely." },
      { type: "h3", text: "Social Connections: Powerful Medicine" },
      { type: "p", text: "Strong relationships reduce heart attack risk by 50% compared to isolated individuals. Regular social interaction lowers cortisol, boosts immune function, and provides emotional support. Even brief positive interactions reduce stress markers measurably." },
      { type: "h3", text: "Adequate Sleep: Restoration Essential" },
      { type: "p", text: "During sleep, your cardiovascular system repairs and resets. Poor sleep elevates blood pressure, inflammatory markers, stress hormones by 40%, and increases heart attack risk by 48%. Aim for 7-9 hours nightly through consistent schedules, cool dark bedroom, limiting caffeine and screens." },
      { type: "h2", text: "Additional Stress-Reduction Strategies" },
      { type: "list", items: ["Journaling: Write about stressors to process emotions—15 minutes daily reduces anxiety", "Tai Chi: Gentle movement and meditation combined—lower stress hormones", "Massage: Physical relaxation releases tension and lowers cortisol", "Nature exposure: Time in nature reduces blood pressure and anxiety by 20-30%", "Hobbies and creative activities: Engaging activities shift focus from stressors", "Cognitive behavioral therapy: Professional help rewires stress responses", "Limit news/social media: Information overload increases anxiety"] },
      { type: "highlight", text: "Studies show that people who practice daily stress management have 48% lower risk of heart attack than those with untreated chronic stress. Stress reduction isn't luxury—it's medical necessity for heart health!" },
    ],
  },
  "women-heart-disease": {
    title: "Heart Disease in Women: Why Symptoms Are Different",
    image: "https://images.pexels.com/photos/415886/pexels-photo-415886.jpeg?w=1200&h=600&fit=crop",
    date: "February 20, 2026",
    readTime: "13 min read",
    content: [
      { type: "p", text: "Heart disease is the leading cause of death in women, claiming more lives than all cancers combined. Yet women are often overlooked in cardiac research and underdiagnosed compared to men. Women experience different symptoms than men and tend to delay seeking medical attention, sometimes with fatal consequences. This gender gap in cardiac care is a critical health issue that must be addressed." },
      { type: "h2", text: "The Gender Gap in Heart Disease" },
      { type: "p", text: "Heart disease kills 1 in 3 women annually—far more than breast cancer (1 in 30). Yet only 54% of women recognize heart disease as their leading health threat. Men have more traditional heart attacks with obvious symptoms; women's presentations are atypical and easily missed. Studies show women receive fewer diagnostic tests, fewer preventive medications, and delayed interventions compared to men with similar symptoms." },
      { type: "h2", text: "Why Symptoms Differ in Women" },
      { type: "p", text: "Women's heart disease often involves smaller blood vessels (microvascular disease) rather than the large blockages typically seen in men. Additionally, women's hormones, different stress responses, and social factors create unique presentations. Estrogen normally protects cardiovascular health, so menopause dramatically increases risk as estrogen declines." },
      { type: "h3", text: "Microvascular Disease Explained" },
      { type: "p", text: "Instead of one major blockage, women develop disease across many small arteries. This means standard angiography (which looks for large blockages) may appear normal despite significant disease. It requires special testing (coronary flow reserve, SPECT imaging) to detect. Women with microvascular disease have worse prognosis because it's so often missed." },
      { type: "h2", text: "Women's Unique Heart Attack Symptoms" },
      { type: "list", items: ["Chest tightness or pressure (different from crushing sensation in men)", "Shortness of breath, sometimes WITHOUT chest pain (most common symptom missed)", "Unusual fatigue or sudden exhaustion", "Nausea or vomiting", "Jaw, neck, shoulder, or back pain", "Indigestion or stomach discomfort", "Cold sweats and profuse sweating", "Weakness or numbness in arms", "Anxiety or sense of doom"] },
      { type: "h3", text: "The \"Silent\" Presentation" },
      { type: "p", text: "Some women experience heart attacks with little to no chest pain, making them seem less serious. These women often miss the window for emergency treatment because they don't recognize the danger. If you experience unexplained shortness of breath, excessive fatigue, or feeling unwell, get evaluated—don't wait for chest pain." },
      { type: "h2", text: "Why Women's Symptoms Get Missed" },
      { type: "p", text: "Women attribute symptoms to stress, anxiety, panic attacks, acid reflux, or menopause. Healthcare providers may downplay complaints, attributing them to anxiety or offering reassurance without investigation. Women themselves may minimize symptoms, having been socialized to be stoic. This delay in recognizing danger and seeking care is literally life-threatening." },
      { type: "list", items: ["Women delay seeking care by 30 minutes on average compared to men", "Women report less chest pain and more atypical symptoms", "Doctors take longer to diagnose women and perform fewer tests", "Women with depression have 3× higher misdiagnosis rates", "Women of color face additional disparities in recognition and treatment"] },
      { type: "img", src: "https://images.pexels.com/photos/4947517/pexels-photo-4947517.jpeg?w=800&h=500&fit=crop", alt: "Women's healthcare and wellness" },
      { type: "h2", text: "Risk Factors Specific or Higher in Women" },
      { type: "h3", text: "Menopause and Hormone Transition" },
      { type: "p", text: "Pre-menopausal women have 10 times lower heart attack risk than age-matched men due to estrogen protection. After menopause, this protective effect disappears, and risk rapidly approaches men's. Hormone replacement therapy (HRT) doesn't prevent heart disease as once thought." },
      { type: "h3", text: "Pregnancy Complications" },
      { type: "p", text: "Pre-eclampsia, gestational diabetes, and pregnancy loss indicate increased lifelong cardiovascular risk. These conditions reflect underlying vascular dysfunction that increases future heart disease risk." },
      { type: "h3", text: "Psychosocial Stress" },
      { type: "p", text: "Women experience higher rates of depression, anxiety, and chronic stress. Caregiving responsibilities (children, aging parents) increase psychological burden. Research shows job strain has greater cardiac impact in women than men." },
      { type: "h3", text: "Autoimmune Diseases" },
      { type: "p", text: "Lupus and rheumatoid arthritis are 3× more common in women and dramatically increase cardiac risk through chronic inflammation." },
      { type: "h2", text: "Diagnostic Challenges" },
      { type: "p", text: "Standard EKGs have 25% false negative rate in women with heart disease. Stress testing is less accurate in women. Coronary angiography misses microvascular disease. Women often need advanced testing: SPECT imaging, coronary flow reserve measurement, or advanced blood biomarkers." },
      { type: "h2", text: "What Women Should Do" },
      { type: "list", items: ["Know your risk factors: family history, blood pressure, cholesterol, glucose", "Start screening early: By age 20 if risk factors present, by age 40 if healthy", "Don't dismiss symptoms: Seek immediate care for any chest discomfort, shortness of breath, or unusual fatigue", "Insist on thorough evaluation: If symptoms dismissed, seek second opinion", "Take preventive medications: Aspirin, statins as recommended by your doctor", "Adopt heart-healthy lifestyle: Exercise 150 min/week, Mediterranean diet, stress management", "Monitor blood pressure at home", "Stop smoking and avoid secondhand smoke", "Manage diabetes and thyroid disease aggressively"] },
      { type: "highlight", text: "CRITICAL: Women wait an average of 37 minutes to call emergency services compared to 10 minutes for men during heart attacks. This delay costs lives. Trust your instincts—if something feels wrong with your heart, get emergency care immediately." },
      { type: "h2", text: "Advocacy and Action" },
      { type: "p", text: "Ask your doctor specifically about your cardiac risk and what tests you need. Women's symptoms aren't less important than men's—they're just different. Advocate for yourself in healthcare encounters. If you're not satisfied with your evaluation, seek another opinion. Your heart health is too important to ignore." },
    ],
  },
  "diabetes-heart-disease": {
    title: "Diabetes and Heart Disease: The Dangerous Link",
    image: "https://images.pexels.com/photos/3962181/pexels-photo-3962181.jpeg?w=1200&h=600&fit=crop",
    date: "February 18, 2026",
    readTime: "13 min read",
    content: [
      { type: "p", text: "People with diabetes are 2-4 times more likely to develop heart disease than those without diabetes. The relationship between these conditions is well-established: high blood sugar damages blood vessels and accelerates atherosclerosis. Approximately 1 in 3 diabetic patients will develop significant heart disease, making aggressive management essential." },
      { type: "h2", text: "Why Diabetes Increases Heart Risk: Multiple Mechanisms" },
      { type: "h3", text: "Blood Vessel Damage (Endothelial Dysfunction)" },
      { type: "p", text: "High glucose levels damage the inner lining of blood vessels (the endothelium), promoting inflammation and plaque formation. This damage begins early and accumulates over years. The vascular damage extends to large arteries (macrovascular disease) and small capillaries (microvascular disease), affecting the heart, brain, kidneys, and extremities." },
      { type: "h3", text: "Abnormal Lipid Profiles (Dyslipidemia)" },
      { type: "p", text: "Diabetic patients typically have elevated triglycerides (30-50% higher), low HDL cholesterol (10-15% lower), and small dense LDL particles that penetrate artery walls more easily. This lipid pattern is particularly atherogenic (plaque-promoting), making cholesterol management even more critical." },
      { type: "h3", text: "Increased Inflammation and Oxidative Stress" },
      { type: "p", text: "Diabetes triggers chronic inflammation with elevated inflammatory markers (C-reactive protein, IL-6). High glucose creates free radicals (oxidative stress) that damage arterial walls and promote atherosclerosis progression." },
      { type: "h3", text: "Platelet Dysfunction and Increased Clotting" },
      { type: "p", text: "Diabetics have overactive platelets, increasing blood clotting tendency and heart attack/stroke risk. This is why antiplatelet therapy (aspirin) is often recommended for diabetic patients." },
      { type: "h3", text: "Increased Blood Pressure" },
      { type: "p", text: "80% of diabetics develop hypertension, which compounds cardiovascular risk substantially." },
      { type: "h2", text: "The \"Silent Ischemia\" Problem" },
      { type: "p", text: "Many diabetics with significant coronary disease experience no chest pain—the warning signal that alerts non-diabetics to seek care. This silent ischemia means heart attacks often occur unexpectedly, and diagnostic workup is delayed. Some studies suggest diabetics have twice the rate of silent myocardial infarction (heart attacks without symptoms)." },
      { type: "h2", text: "Heart Failure and Diabetic Cardiomyopathy" },
      { type: "p", text: "Beyond coronary artery disease, diabetes damages the heart muscle itself through high glucose toxicity, resulting in diabetic cardiomyopathy. This leads to heart failure even without significant coronary blockages—a pattern seen increasingly in diabetic patients." },
      { type: "img", src: "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?w=800&h=500&fit=crop", alt: "Blood glucose monitoring and diabetes management" },
      { type: "h2", text: "Type 1 vs Type 2 Diabetes" },
      { type: "h3", text: "Type 1 Diabetes" },
      { type: "p", text: "Even with good glucose control, Type 1 diabetics have elevated heart disease risk due to chronic inflammation and immune activation. The longer diabetes duration and earlier onset (often in childhood) means years of vascular exposure." },
      { type: "h3", text: "Type 2 Diabetes" },
      { type: "p", text: "Type 2 often coexists with metabolic syndrome (central obesity, hypertension, dyslipidemia), creating a clustering of risk factors. The delay in diagnosis (often years) means significant vascular damage already occurred before treatment begins." },
      { type: "h2", text: "Comprehensive Protection Strategy for Diabetics" },
      { type: "h3", text: "1. Glucose Control" },
      { type: "list", items: ["Maintain HbA1c below 7% (or individualized target)", "Target fasting glucose 80-130 mg/dL", "Avoid hypoglycemia (frequent severe lows increase cardiac events)", "Use continuous glucose monitoring for improved control"] },
      { type: "h3", text: "2. Blood Pressure Management" },
      { type: "list", items: ["Control to below 130/80 mmHg (lower targets than non-diabetics)", "Use ACE inhibitors or ARBs as first-line agents (kidney protection too)", "Ensure adequate medication adherence"] },
      { type: "h3", text: "3. Aggressive Lipid Management" },
      { type: "list", items: ["All diabetics age 40-75 should take statins (proven to prevent heart attacks)", "LDL target: below 70 mg/dL (below 55 if prior heart disease)", "Consider combination therapy (statin + ezetimibe + PCSK9 inhibitor) for high-risk patients", "Triglyceride management through diet and medications"] },
      { type: "h3", text: "4. Aspirin Therapy" },
      { type: "list", items: ["Consider low-dose aspirin (81mg daily) for primary prevention in high-risk diabetics", "Essential for secondary prevention (after prior heart attack/stroke)"] },
      { type: "h3", text: "5. SGLT2 Inhibitor Medications" },
      { type: "p", text: "Newer diabetes medications (empagliflozin, canagliflozin, dapagliflozin) show remarkable cardiac benefits beyond glucose lowering—reducing heart failure hospitalizations by 25-40% and cardiovascular death risk. These should be considered even for glucose control alone." },
      { type: "h3", text: "6. GLP-1 Receptor Agonists" },
      { type: "p", text: "Medications like semaglutide and dulaglutide reduce heart attack/stroke risk by 25-30% and promote weight loss. Increasingly recommended for diabetics with cardiovascular disease or multiple risk factors." },
      { type: "h3", text: "7. Exercise and Weight Management" },
      { type: "list", items: ["150 minutes moderate aerobic activity weekly", "Resistance training 2-3 times weekly", "5-10% weight loss if overweight improves all risk factors", "Structured programs with dietitian support improve compliance"] },
      { type: "h3", text: "8. Heart Health Screening" },
      { type: "p", text: "All diabetics should have EKG at diagnosis. Those with additional risk factors or symptoms need stress testing, coronary imaging, or direct angiography. Don't assume normal stress test reliably rules out disease in diabetics (false negative rate 20-30%)." },
      { type: "h2", text: "Surgical Considerations" },
      { type: "p", text: "When revascularization (angioplasty vs bypass) is needed, diabetic patients have better long-term outcomes with bypass surgery versus angioplasty for multi-vessel disease. This should inform surgical decision-making." },
      { type: "highlight", text: "The goal is aggressive management of ALL risk factors simultaneously. Diabetic patients who achieve optimal glucose control (HbA1c 7%), blood pressure (130/80), and cholesterol (LDL 70) on appropriate medications can reduce heart attack/stroke risk by 45-60% compared to inadequately controlled diabetics." },
    ],
  },
  "exercise-cardiac-benefits": {
    title: "The Power of Exercise: Transform Your Heart Health",
    image: "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?w=1200&h=600&fit=crop",
    date: "February 15, 2026",
    readTime: "13 min read",
    content: [
      { type: "p", text: "Exercise is medicine for your heart. Regular physical activity strengthens the heart muscle, improves blood flow, lowers blood pressure, and reduces the risk of heart disease by up to 35%. Yet many people remain sedentary, missing this powerful protection. I've seen patients transform their cardiac health through consistent exercise, sometimes avoiding medications or procedures entirely." },
      { type: "h2", text: "How Exercise Protects Your Heart" },
      { type: "h3", text: "Strengthens Heart Muscle" },
      { type: "p", text: "Regular aerobic exercise increases the heart's pumping efficiency, meaning it works less hard to circulate blood. Over time, the resting heart rate decreases as the heart becomes stronger. Stroke volume (amount of blood pumped per beat) increases by 20-30% with training." },
      { type: "h3", text: "Improves Cholesterol Profile" },
      { type: "p", text: "Exercise raises HDL (good) cholesterol by 10-15%, lowers LDL by 5%, and reduces triglycerides by 15-30%. This favorable lipid shift reduces arterial damage and plaque formation." },
      { type: "h3", text: "Lowers Blood Pressure" },
      { type: "p", text: "Regular activity reduces both systolic and diastolic blood pressure by 5-8 mmHg—equivalent to some blood pressure medications. Sedentary individuals have 35% higher hypertension risk." },
      { type: "h3", text: "Reduces Inflammation" },
      { type: "p", text: "Exercise decreases inflammatory markers (C-reactive protein, IL-6) by 20-30%. Chronic inflammation drives atherosclerosis, so this anti-inflammatory effect is cardioprotective." },
      { type: "h3", text: "Improves Endothelial Function" },
      { type: "p", text: "Exercise enhances the inner lining of blood vessels, improving vasodilation and blood flow. This is fundamental to preventing atherosclerosis and heart disease." },
      { type: "h3", text: "Improves Glucose Control" },
      { type: "p", text: "Exercise increases insulin sensitivity by 25-50%, helping prevent diabetes or improving control if already diabetic. This reduces a major cardiovascular risk factor." },
      { type: "h3", text: "Reduces Arrhythmia Risk" },
      { type: "p", text: "Regular exercise decreases abnormal heart rhythms. Paradoxically, intense exercise can trigger arrhythmias in sedentary people, but with training, arrhythmia risk decreases substantially." },
      { type: "h2", text: "The Evidence: Heart Disease Prevention Through Exercise" },
      { type: "p", text: "Research overwhelmingly demonstrates exercise's power: Regular exercisers have 35% lower mortality from all causes. People who are physically active have 50% lower heart attack risk. Exercise after a heart attack reduces future heart attack risk by 35% and sudden cardiac death risk by 60%. Even modest activity (walking 30 minutes daily) provides significant protection." },
      { type: "img", src: "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?w=800&h=500&fit=crop", alt: "Regular physical activity and exercise for cardiac health" },
      { type: "h2", text: "Recommended Exercise Guidelines" },
      { type: "h3", text: "Aerobic Activity" },
      { type: "list", items: ["150 minutes of moderate-intensity aerobic activity weekly (preferred)", "OR 75 minutes of vigorous-intensity activity weekly", "OR equivalent combination of both", "Moderate intensity: brisk walking where you can talk but not sing", "Vigorous intensity: running or cycling where conversation is difficult"] },
      { type: "h3", text: "Resistance Training" },
      { type: "list", items: ["2+ days per week, all major muscle groups", "8-12 repetitions at 70-80% of maximum weight", "Improves muscle mass, metabolism, and glucose control", "Don't skip resistance—it's crucial for overall cardiovascular health"] },
      { type: "h3", text: "Flexibility and Balance" },
      { type: "list", items: ["Gentle stretching 2-3 times weekly", "Yoga or tai chi improves flexibility and stress reduction", "Balance training prevents falls in older adults"] },
      { type: "h2", text: "Consistency Over Intensity" },
      { type: "p", text: "The most important factor is doing it CONSISTENTLY. Three 10-minute sessions daily provides similar benefits to one 30-minute session. The key is regularity—make exercise as habitual as brushing your teeth." },
      { type: "h2", text: "Best Cardiac-Beneficial Exercises" },
      { type: "h3", text: "Walking" },
      { type: "p", text: "Brisk walking (3-4 mph) for 30-45 minutes daily provides excellent cardiovascular benefits without joint stress. Walking 30 minutes daily reduces heart attack risk by 35%. Perfect for beginners and all fitness levels." },
      { type: "h3", text: "Cycling" },
      { type: "p", text: "Indoor or outdoor cycling strengthens leg muscles while improving aerobic fitness. Low impact on joints. Can adjust intensity easily based on fitness level." },
      { type: "h3", text: "Swimming" },
      { type: "p", text: "Full-body workout using major muscle groups. Excellent for those with joint problems. Water supports your weight, reducing injury risk." },
      { type: "h3", text: "Running/Jogging" },
      { type: "p", text: "High cardiovascular benefits but requires baseline fitness. Start with walk-jog intervals if new to exercise. Improves heart pumping efficiency more than walking alone." },
      { type: "h3", text: "Dancing" },
      { type: "p", text: "Fun, engaging, and excellent cardio. The enjoyment factor improves adherence. Social dancing adds social connection benefits." },
      { type: "h3", text: "Rowing" },
      { type: "p", text: "Engages core, arms, and legs. Builds strength and endurance simultaneously. Excellent for cardiovascular conditioning." },
      { type: "h2", text: "Special Populations" },
      { type: "h3", text: "After a Heart Attack" },
      { type: "p", text: "Cardiac rehabilitation programs starting 1-2 weeks post-discharge are crucial. Supervised exercise ensures safety while rebuilding cardiac capacity. Benefits include 25% reduction in mortality and improved quality of life." },
      { type: "h3", text: "Heart Failure Patients" },
      { type: "p", text: "Even those with heart failure benefit from regular exercise, which improves functional capacity and quality of life. Exercise training reduces hospitalizations by 25-30%." },
      { type: "h3", text: "Older Adults" },
      { type: "p", text: "Regular exercise prevents age-related decline in heart function. Never too old to start—even 85-year-olds benefit from consistent activity." },
      { type: "h2", text: "Getting Started" },
      { type: "list", items: ["Get medical clearance before starting intense exercise, especially if you have risk factors", "Start gradually: 10-15 minutes daily and gradually increase", "Find activities you enjoy—adherence requires liking what you do", "Exercise with others for accountability and motivation", "Track your progress to maintain motivation", "Be patient—benefits take 4-8 weeks to become noticeable"] },
      { type: "highlight", text: "TRUTH: Regular exercise is as powerful as medications for preventing heart disease. A 45-year-old who exercises consistently has cardiovascular fitness of a 25-year-old who's sedentary. It's never too late to start benefiting!" },
    ],
  },
  "echocardiogram-explained": {
    title: "Echocardiogram Explained: What to Expect",
    image: "https://images.pexels.com/photos/3807513/pexels-photo-3807513.jpeg?w=1200&h=600&fit=crop",
    date: "February 12, 2026",
    readTime: "11 min read",
    content: [
      { type: "p", text: "An echocardiogram is a painless ultrasound test that creates detailed images of your heart. It's one of the most useful tools for evaluating cardiac function, structure, and blood flow. Over 10 million echocardiograms are performed yearly in the US, making it the most common cardiac imaging test. Understanding what to expect reduces anxiety and helps you prepare." },
      { type: "h2", text: "What Is an Echocardiogram?" },
      { type: "p", text: "An echocardiogram uses high-frequency sound waves to visualize your heart's chambers, valves, and blood flow in real-time. The ultrasound transducer emits sound waves that bounce off heart structures and create images processed by computer. There's no radiation exposure, and it's completely safe—even during pregnancy and multiple procedures." },
      { type: "h2", text: "Types of Echocardiograms" },
      { type: "h3", text: "Transthoracic Echocardiogram (TTE)" },
      { type: "p", text: "The most common type, accounting for 90% of echocardiograms. A transducer (probe) is placed on your chest from various angles to obtain images. Takes 20-30 minutes. Requires no downtime—you can drive yourself home and resume all activities. Images obtained show the heart in real-time with animation showing contraction." },
      { type: "h3", text: "Transesophageal Echocardiogram (TEE)" },
      { type: "p", text: "A specialized probe is advanced down the esophagus to obtain superior images of posterior heart structures, particularly the left atrium (important for detecting blood clots in atrial fibrillation) and the aorta. Requires sedation. Used for specific conditions or during cardiac procedures/surgery. Takes 20-40 minutes." },
      { type: "h3", text: "Stress Echocardiogram" },
      { type: "p", text: "Echocardiogram images recorded before, during, and after exercise (on a treadmill or stationary bike) to assess how your heart responds to stress. Helps detect inducible ischemia (insufficient blood flow under stress). Alternative: pharmacologic stress using dobutamine or adenosine medications for patients unable to exercise." },
      { type: "h3", text: "3D Echocardiography" },
      { type: "p", text: "Advanced technique providing three-dimensional volumetric images. Superior for assessing complex valve disease and calculating precise chamber volumes. Increasingly used for surgical planning." },
      { type: "h2", text: "What the Test Can Detect" },
      { type: "h3", text: "Structural Findings" },
      { type: "list", items: ["Left and right ventricular size and function—is the heart enlarged? Is it contracting normally?", "Left atrial size—important marker of cardiac health and atrial fibrillation risk", "Heart valve problems—thickening, regurgitation (backward flow), stenosis (narrowing)", "Blood clots inside the heart chambers", "Masses or tumors in the heart", "Pericardial effusion (fluid around the heart)"] },
      { type: "h3", text: "Functional Findings" },
      { type: "list", items: ["Ejection fraction (EF): percentage of blood pumped with each contraction—normal is 50-70%, below 40% indicates heart failure", "Wall motion abnormalities: regions of heart muscle not contracting normally, suggesting prior heart attack or ischemia", "Diastolic function: how well the heart relaxes and fills, important for detecting heart failure with preserved EF", "Pressure measurements inside the heart chambers"] },
      { type: "img", src: "https://trocaire.edu/academics/wp-content/uploads/sites/2/2021/08/PFI_Echocardiography_1200x600.jpg", alt: "Echocardiography ultrasound of the heart" },
      { type: "h2", text: "The Procedure: What to Expect" },
      { type: "h3", text: "Before Your Test" },
      { type: "list", items: ["Wear comfortable, loose-fitting clothing that's easy to remove from the chest", "Eat light meals before testing (no special restriction usually, but check your facility instructions)", "For stress echo: wear comfortable athletic shoes and clothing suitable for exercise", "For TEE: follow NPO (nothing by mouth) instructions, typically 4-6 hours before the procedure"] },
      { type: "h3", text: "During the Test" },
      { type: "list", items: ["You'll lie on an exam table, usually on your left side", "A technician will apply warm ultrasound gel to your chest", "The transducer will be placed at various positions on your chest wall", "You may need to hold your breath briefly as images are obtained", "Feels like gentle pressure on your chest—no pain", "Rest assured if you feel your heartbeat irregularly—the technician notes important findings"] },
      { type: "h3", text: "After the Test" },
      { type: "list", items: ["Immediately resume all activities—echocardiogram has no recovery period", "Wash off the ultrasound gel", "Results reviewed by cardiologist and forwarded to your referring physician", "If urgent findings, your doctor may call with results same-day"] },
      { type: "h2", text: "Understanding Your Results" },
      { type: "h3", text: "Normal Results" },
      { type: "p", text: "Normal-sized heart chambers, normal ventricular function (EF 50-70%), normal valves with no significant leaks or narrowing, normal filling pattern. This provides reassurance that your heart is structurally and functionally normal." },
      { type: "h3", text: "Abnormal Findings" },
      { type: "p", text: "Depending on findings, your doctor may recommend: medications, lifestyle changes, additional testing, heart procedures, or more frequent monitoring with repeat echocardiograms." },
      { type: "h2", text: "When Echocardiograms Are Recommended" },
      { type: "list", items: ["Suspected heart failure or shortness of breath", "Heart murmur detected on physical exam", "Prior heart attack to assess residual damage", "Atrial fibrillation to assess atrial size and risk of clots", "Valve disease (severe valve disease requires monitoring)", "Palpitations—to rule out structural causes", "Hypertension complications", "Chest pain or cardiac symptoms", "Post-heart surgery to assess repair success"] },
      { type: "h2", text: "Limitations of Echocardiography" },
      { type: "p", text: "While echocardiography is powerful, it has limitations: Poor acoustic windows (visible bone, obesity, or emphysema limits image quality). Coronary artery disease without wall motion abnormality not detected (angiography needed for that). Some valve disease requires advanced imaging (CT, MRI). Some masses/emboli missed on TTE but detected on TEE." },
      { type: "highlight", text: "Echocardiography is 90% accurate for detecting major heart problems and remains the preferred first-line imaging test for most cardiac conditions. It's low-cost, safe, and incredibly informative—no wonder it's the most commonly performed cardiac test!" },
    ],
  },
  "family-history-heart-disease": {
    title: "Family History of Heart Disease: What Are Your Risks?",
    image: "https://images.pexels.com/photos/3807514/pexels-photo-3807514.jpeg?w=1200&h=600&fit=crop",
    date: "February 10, 2026",
    readTime: "12 min read",
    content: [
      { type: "p", text: "If heart disease runs in your family, you likely face elevated risk. Genetics accounts for 30-60% of heart disease risk—comparable to the influence of smoking and physical activity. However, having family history doesn't mean you'll definitely develop heart disease—your lifestyle choices significantly modify your risk. I've seen patients with strong family histories remain heart-healthy through aggressive prevention, while others without family history developed disease through poor habits." },
      { type: "h2", text: "Understanding Genetic Risk" },
      { type: "p", text: "You have significantly increased risk if: a parent had a heart attack or stroke before age 55 (male relatives) or 65 (female relatives), or if multiple family members had early heart disease. The younger the age of family member's heart attack, the higher your inherited risk." },
      { type: "h3", text: "Risk Quantification" },
      { type: "p", text: "Having one parent with early heart disease increases your risk 1.5-2 fold. Having both parents with heart disease increases risk 3-4 fold. Siblings with early heart disease indicates high genetic loading. First-degree relatives (parents, siblings, children) matter most; more distant relatives are less predictive." },
      { type: "h2", text: "How Genetics Influence Heart Disease" },
      { type: "h3", text: "Genetic Predisposition to High Cholesterol" },
      { type: "p", text: "Some families inherit genes causing unusually high LDL cholesterol (familial hypercholesterolemia affects 1 in 250 people). These individuals have LDL levels 2-10 times higher than normal, causing early atherosclerosis. Heterozygous familial hypercholesterolemia (one affected gene) increases heart attack risk 10-fold; homozygous (both genes affected) risks heart attack in childhood if untreated." },
      { type: "h3", text: "Tendency Toward High Blood Pressure" },
      { type: "p", text: "Hypertension has strong genetic component—if both parents are hypertensive, 60% of children develop hypertension. Genetic variants affecting sodium handling and blood vessel tone determine individual tendency." },
      { type: "h3", text: "Greater Inflammation Response" },
      { type: "p", text: "Some families have genetic predisposition to chronic inflammation (elevated CRP, IL-6), which accelerates atherosclerosis. These individuals' immune systems are more activated, promoting plaque formation." },
      { type: "h3", text: "Blood Clotting Abnormalities" },
      { type: "p", text: "Genetic variations affecting clotting factors increase thrombotic tendency. Families with Factor V Leiden or prothrombin mutations have increased blood clot risk." },
      { type: "h3", text: "Metabolic Syndrome Predisposition" },
      { type: "p", text: "Genetic factors determine how your body handles glucose, stores fat, and regulates blood pressure. Some individuals are genetically resistant to insulin, pre-disposed to obesity, and prone to developing diabetes—all cardiac risk factors." },
      { type: "img", src: "https://images.pexels.com/photos/3807514/pexels-photo-3807514.jpeg?w=800&h=500&fit=crop", alt: "Family history and genetic predisposition" },
      { type: "h2", text: "Special Genetic Conditions" },
      { type: "h3", text: "Familial Hypercholesterolemia (FH)" },
      { type: "p", text: "Affects 1 in 250-500 people. Caused by mutations in genes regulating LDL cholesterol. Heterozygous FH: 2-3 million Americans have it but 90% are undiagnosed. Early identification and aggressive lipid management critical—can prevent early heart attacks." },
      { type: "h3", text: "Hypertrophic Cardiomyopathy (HCM)" },
      { type: "p", text: "Genetic disorder causing abnormal heart muscle thickening. Affects 1 in 500 people. Increases risk of heart failure, arrhythmias, and sudden cardiac death, particularly with intense exercise. Genetic testing recommended for all first-degree relatives." },
      { type: "h3", text: "Dilated Cardiomyopathy (DCM)" },
      { type: "p", text: "Heart muscle weakens and dilates, leading to heart failure. 30-50% of DCM cases are inherited. Genetic testing guides family screening and risk stratification." },
      { type: "h3", text: "Arrhythmogenic Conditions" },
      { type: "p", text: "Long QT syndrome, Brugada syndrome, and catecholaminergic polymorphic ventricular tachycardia are inherited arrhythmia conditions increasing sudden cardiac death risk. Family screening critical if one relative affected." },
      { type: "h2", text: "Maximizing Protection Despite Family History" },
      { type: "h3", text: "Aggressive Risk Factor Management" },
      { type: "p", text: "If you have family history, be more aggressive about controlling modifiable risks than population guidelines recommend: Aim for lower blood pressure targets (120/80 or below vs. standard 130/80); Stricter cholesterol goals (LDL below 70 vs. standard 100); Maintain optimal weight (BMI 18.5-24.9, not just 25-30); Exercise more intensively (consider exceeding 150 min/week); Stricter diet (Mediterranean diet preferred); Earlier and more aggressive medication initiation if lifestyle changes insufficient." },
      { type: "h3", text: "Genetic Testing and Counseling" },
      { type: "p", text: "Discuss with your doctor whether genetic testing is appropriate. Conditions like familial hypercholesterolemia benefit from DNA testing. Genetic counselors help interpret results and guide family screening. Insurance often covers testing if family history strongly suggestive." },
      { type: "h3", text: "Early and Frequent Screening" },
      { type: "p", text: "Start cardiac screening earlier than standard guidelines: By age 20 if strong family history; By age 30 if moderate family history; Regular screening every 1-2 years for those with genetic risk. Testing may include: lipid panels, blood pressure, EKG, stress testing, coronary calcium scoring, or advanced imaging." },
      { type: "h3", text: "Preventive Medications" },
      { type: "p", text: "Consider preventive medications earlier than you would without family history. Statins may be started even with normal cholesterol if family history warrants. Aspirin for primary prevention may be considered (individualized decision). ACE inhibitors if hypertensive. Beta-blockers if certain genetic arrhythmias." },
      { type: "h2", text: "Family Screening" },
      { type: "p", text: "If you've had a heart attack or stroke, your relatives should know and get evaluated. Screening allows early identification of high-risk relatives who can benefit from aggressive prevention. Close relatives (parents, siblings, children) should have: Lipid panel, Blood pressure check, Glucose screening, Possibly EKG or advanced testing depending on your diagnosis." },
      { type: "h2", text: "Lifestyle Factors Override Genetics" },
      { type: "p", text: "The encouraging news: even with unfavorable genetics, lifestyle modification dramatically reduces risk. Studies show: Smokers with family history have 10× higher risk than non-smokers with same genetics; Sedentary individuals with family history have 3× higher risk than active relatives; Those maintaining healthy weight, exercising regularly, not smoking, managing stress, and following heart-healthy diet have 50-70% lower heart attack risk despite family history." },
      { type: "h2", text: "Action Steps Today" },
      { type: "list", items: ["Know your family history: Ask relatives about heart disease, stroke, sudden death, diabetes, high cholesterol, hypertension", "Discuss family history with your doctor and ask if you need genetic testing", "Get baseline screening: blood pressure, cholesterol, glucose, EKG", "Calculate your 10-year cardiovascular risk using online tools or with your doctor", "Adopt aggressive heart-healthy behaviors regardless of family history", "If you have familial hypercholesterolemia or other genetic condition, ensure all first-degree relatives get screened", "Take prescribed preventive medications consistently", "Monitor your health: annual blood pressure, cholesterol, glucose checks"] },
      { type: "highlight", text: "MESSAGE OF HOPE: Strong family history is not destiny. Through aggressive risk factor management, genetic screening when appropriate, early intervention, and lifestyle optimization, you can have a healthy heart despite genetic predisposition. Your choices matter as much as your genes!" },
    ],
  },
};

const BlogPost = () => {
  const { slug } = useParams();
  const blog = slug ? blogData[slug] : null;

  if (!blog) {
    return (
      <div className="pt-32 pb-24 text-center container">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-4">Blog Post Not Found</h1>
        <Link to="/blog"><Button variant="outline" className="rounded-2xl">Back to Blog</Button></Link>
      </div>
    );
  }

  return (
    <article className="pt-32 pb-24">
      <div className="container max-w-4xl">
        <SectionReveal>
          <div className="mb-8">
            <Link to="/blog" className="text-sm text-primary hover:underline mb-4 inline-block">← Back to Blog</Link>
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground leading-tight mb-6">{blog.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8">
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {blog.date}</span>
              <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {blog.readTime}</span>
              <span className="flex items-center gap-2"><User className="w-4 h-4" /> Dr. Waheed Ashraf</span>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="rounded-3xl overflow-hidden shadow-card mb-12">
            <img src={blog.image} alt={blog.title} className="w-full aspect-video object-cover" />
          </div>
        </SectionReveal>

        {/* Author */}
        <SectionReveal delay={0.15}>
          <div className="flex items-center gap-4 p-6 glass-strong rounded-2xl shadow-card mb-12">
            <img src={drPhoto} alt="Dr. Waheed Ashraf" className="w-14 h-14 rounded-xl object-cover object-top" loading="lazy" />
            <div>
              <div className="font-heading font-semibold text-foreground">Dr. Waheed Ashraf</div>
              <div className="text-sm text-muted-foreground">Consultant Cardiologist · MBBS, FCPS</div>
            </div>
          </div>
        </SectionReveal>

        {/* Content */}
        <div className="prose-custom">
          {blog.content.map((block, i) => {
            if (block.type === "h2") return <h2 key={i} className="font-heading text-2xl font-bold text-foreground mt-10 mb-4">{block.text}</h2>;
            if (block.type === "h3") return <h3 key={i} className="font-heading text-xl font-semibold text-foreground mt-8 mb-3">{block.text}</h3>;
            if (block.type === "p") return <p key={i} className="text-muted-foreground leading-relaxed mb-4">{block.text}</p>;
            if (block.type === "highlight") return (
              <div key={i} className="my-8 p-6 rounded-2xl bg-primary/5 border-l-4 border-primary">
                <p className="text-foreground font-medium text-sm leading-relaxed">{block.text}</p>
              </div>
            );
            if (block.type === "list") return (
              <ul key={i} className="my-6 ml-6 space-y-3">
                {block.items?.map((item, j) => (
                  <li key={j} className="flex gap-3 text-muted-foreground leading-relaxed">
                    <span className="text-primary font-bold shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
            if (block.type === "img") return (
              <div key={i} className="my-8 rounded-2xl overflow-hidden shadow-card">
                <img src={block.src} alt={block.alt} className="w-full aspect-video object-cover" loading="lazy" />
              </div>
            );
            return null;
          })}
        </div>

        {/* CTA */}
        <SectionReveal>
          <div className="mt-16 p-10 rounded-3xl gradient-hero text-center">
            <h3 className="font-heading text-2xl font-bold text-primary-foreground mb-4">Concerned About Your Heart Health?</h3>
            <p className="text-primary-foreground/80 mb-6">Schedule a consultation with Dr. Waheed Ashraf today.</p>
            <Link to="/appointment">
              <Button size="lg" variant="secondary" className="rounded-2xl">
                Book Appointment <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </SectionReveal>
      </div>
    </article>
  );
};

export default BlogPost;
