import { notFound } from "next/navigation";
import Link from "next/link";
import { generateMetadata as genMeta } from "@/lib/seo";
import { ArrowRight, CheckCircle, MessageSquare, Brain, Lightbulb, Users } from "lucide-react";
import type { Metadata } from "next";
import AuthCTAButton from "@/components/AuthCTAButton";

interface InterviewData {
  title: string;
  subtitle: string;
  technical: { q: string; a: string }[];
  hr: { q: string; a: string }[];
  problemSolving: { q: string; a: string }[];
  tipsForFreshers: string[];
}

const INTERVIEWS: Record<string, InterviewData> = {
  "software-engineer": {
    title: "Software Engineer Interview Questions",
    subtitle: "Top technical, HR, and problem-solving questions asked in Indian software engineer interviews — with sample answers.",
    technical: [
      { q: "Explain the difference between ArrayList and LinkedList in Java.", a: "ArrayList uses a dynamic array internally — fast random access (O(1)) but slow insertion/deletion in the middle (O(n)). LinkedList uses doubly-linked nodes — slow random access (O(n)) but fast insertion/deletion (O(1)) if you have the node reference." },
      { q: "What is REST API and what are its constraints?", a: "REST (Representational State Transfer) is an architectural style. Its constraints: Client-Server separation, Stateless (each request contains all info), Cacheable, Uniform Interface, Layered System. Common methods: GET, POST, PUT, DELETE." },
      { q: "Explain ACID properties in databases.", a: "Atomicity — all operations complete or none. Consistency — database moves from one valid state to another. Isolation — concurrent transactions do not interfere. Durability — committed data survives system failure." },
      { q: "What is the difference between process and thread?", a: "A process is an independent program with its own memory space. A thread is a lightweight unit within a process that shares the same memory. Context switching between threads is faster than between processes." },
      { q: "How does a HashMap work internally in Java?", a: "HashMap uses an array of buckets. Each bucket is a linked list (or tree for large buckets). It computes hashCode() of the key, applies a hash function to find the bucket index, then uses equals() to find the exact entry. Load factor 0.75 triggers resizing." },
      { q: "What are the SOLID principles?", a: "Single Responsibility — one reason to change. Open/Closed — open for extension, closed for modification. Liskov Substitution — child classes should be substitutable for parents. Interface Segregation — small, focused interfaces. Dependency Inversion — depend on abstractions, not concretions." },
    ],
    hr: [
      { q: "Tell me about yourself.", a: "Start with your education, mention 1-2 key technical skills, describe 1 relevant project with impact, and end with why you want this role. Keep it under 90 seconds." },
      { q: "Why do you want to join our company?", a: "Research the company beforehand. Mention specific products, tech stack, culture, or growth trajectory. Connect your career goals with what the company offers." },
      { q: "What are your strengths and weaknesses?", a: "Strength: pick something job-relevant with proof (e.g., 'I learn frameworks quickly — I picked up Spring Boot in 3 weeks for my capstone project'). Weakness: pick something real but improving (e.g., 'I sometimes over-optimise code — I am learning to balance perfection with delivery timelines')." },
      { q: "Where do you see yourself in 5 years?", a: "Show ambition balanced with realism. Example: 'I want to grow into a senior developer who can own end-to-end features, mentor juniors, and contribute to system design decisions.'" },
      { q: "Why should we hire you?", a: "Match 3 of your skills/experiences directly to the job description. Use evidence: 'You need someone with Java and Spring Boot experience — I built a complete REST API with Spring Boot and deployed it on AWS for my final year project.'" },
    ],
    problemSolving: [
      { q: "Two Sum — Given an array of integers, return indices of two numbers that add up to a target.", a: "Use a hash map. Iterate through the array. For each number, check if (target - current) exists in the map. If yes, return both indices. If not, store current number and index. Time: O(n), Space: O(n)." },
      { q: "Reverse a Linked List.", a: "Iterative approach: initialise prev = null, current = head. While current != null: store next = current.next, current.next = prev, prev = current, current = next. Return prev. Time: O(n), Space: O(1)." },
      { q: "Find the Missing Number in an array of 1 to N.", a: "Calculate expected sum = N*(N+1)/2. Calculate actual sum of array. Missing number = expected - actual. Time: O(n), Space: O(1). Alternative: XOR all numbers from 1 to N and all array elements." },
      { q: "Valid Parentheses — Given a string of brackets, determine if it is valid.", a: "Use a stack. For each opening bracket, push the corresponding closing bracket. For each closing bracket, pop and check match. If stack is empty at the end, valid. Time: O(n), Space: O(n)." },
    ],
    tipsForFreshers: [
      "Practice 150-200 LeetCode problems before your first interview. Focus on arrays, strings, hash maps, and linked lists.",
      "Write clean, readable code during coding rounds. Use meaningful variable names and add comments for complex logic.",
      "Always explain your thought process out loud. Interviewers care about how you think, not just the final answer.",
      "Test your code with edge cases: empty input, single element, duplicates, maximum values.",
      "Prepare 2-3 projects deeply. Be ready to explain architecture, challenges, and what you would do differently.",
      "Research the interviewer on LinkedIn if possible. It helps build rapport and shows genuine interest.",
    ],
  },
  "data-analyst": {
    title: "Data Analyst Interview Questions",
    subtitle: "Common technical, HR, and case-based questions for data analyst interviews in India — with detailed answers.",
    technical: [
      { q: "What is the difference between INNER JOIN and LEFT JOIN?", a: "INNER JOIN returns only rows that have matching values in both tables. LEFT JOIN returns all rows from the left table and matching rows from the right table — unmatched right rows show NULL." },
      { q: "Explain the difference between WHERE and HAVING in SQL.", a: "WHERE filters rows before grouping/aggregation. HAVING filters groups after aggregation. You cannot use aggregate functions in WHERE, but you can in HAVING." },
      { q: "What is normalisation and why is it important?", a: "Normalisation organises data to reduce redundancy and improve integrity. 1NF: atomic values. 2NF: no partial dependency. 3NF: no transitive dependency. BCNF: every determinant is a candidate key." },
      { q: "How would you handle missing data in a dataset?", a: "Options: (1) Delete rows/columns if missingness is small and random. (2) Impute with mean/median/mode for numerical data. (3) Use forward/backward fill for time series. (4) Predict missing values using ML. Always document your approach and its impact." },
      { q: "Explain the difference between correlation and causation.", a: "Correlation means two variables move together statistically. Causation means one variable directly causes change in another. Correlation does not imply causation — always check for confounding variables, reverse causality, or coincidence." },
      { q: "What are the key metrics you would track for an ecommerce business?", a: "Revenue, Conversion Rate, Average Order Value (AOV), Customer Acquisition Cost (CAC), Customer Lifetime Value (CLV), Cart Abandonment Rate, Return Rate, Net Promoter Score (NPS), and Monthly Active Users (MAU)." },
    ],
    hr: [
      { q: "Tell me about yourself.", a: "Mention your degree, analytics tools you know (SQL, Excel, Python, Power BI), one data project with business impact, and your interest in turning data into actionable insights." },
      { q: "Why do you want to be a data analyst?", a: "Connect your analytical mindset with real-world impact. Example: 'I enjoy finding patterns in data and translating them into business decisions. In my internship, I identified a 15% drop in conversion rate and my recommendation recovered 8% of it.'" },
      { q: "How do you explain technical findings to non-technical stakeholders?", a: "Use analogies, visualisations, and focus on business impact. Avoid jargon. Start with the conclusion, then provide supporting evidence. Use dashboards and simple charts rather than raw numbers." },
      { q: "Describe a time you dealt with a difficult dataset.", a: "Use the STAR method. Situation: messy sales data with inconsistent formats. Task: clean and analyse for quarterly report. Action: standardised formats, handled missing values, created validation rules. Result: report delivered on time with 98% accuracy." },
      { q: "What do you know about our company and industry?", a: "Research their products, competitors, recent news, and industry trends. Mention specific data challenges they might face and how your skills address them." },
    ],
    problemSolving: [
      { q: "Given daily sales data, find the top 3 products by revenue for each month.", a: "Use ROW_NUMBER() or RANK() window function partitioned by month and ordered by revenue DESC. Filter where rank <= 3. Alternative: use a CTE with GROUP BY month, product, then apply window function." },
      { q: "A dashboard shows declining user engagement. How do you investigate?", a: "Step 1: Define 'engagement' metric. Step 2: Segment by user type, device, geography, and time. Step 3: Check for external factors (seasonality, competitors, bugs). Step 4: Analyse funnel drop-off points. Step 5: Form hypothesis, test with A/B if possible, recommend action." },
      { q: "Calculate month-over-month growth rate for a subscription business.", a: "Formula: ((Current Month Subscribers - Previous Month Subscribers) / Previous Month Subscribers) * 100. Use LAG() window function to get previous month values. Handle new months (no previous data) with COALESCE or NULL handling." },
      { q: "How would you detect outliers in a dataset?", a: "Methods: (1) Z-score — flag values > 3 standard deviations. (2) IQR — flag values below Q1-1.5*IQR or above Q3+1.5*IQR. (3) Visual: box plots, scatter plots. (4) Domain knowledge — some extreme values may be valid (e.g., luxury purchases)." },
    ],
    tipsForFreshers: [
      "Master SQL thoroughly. 80% of data analyst interviews in India test SQL with practical queries.",
      "Build a portfolio with 2-3 projects using real datasets from Kaggle or government portals. Document your process.",
      "Learn at least one BI tool deeply — Power BI is most common in India, followed by Tableau.",
      "Practice explaining your analysis as a story: problem → data → insights → recommendation → impact.",
      "Be comfortable with Excel — pivot tables, VLOOKUP, conditional formatting, and basic macros are commonly tested.",
      "Read case studies from analytics companies like Mu Sigma, Fractal, and Accenture to understand real-world problems.",
    ],
  },
  "ml-engineer": {
    title: "ML Engineer Interview Questions",
    subtitle: "Machine learning engineering interview questions for Indian tech companies — technical deep-dives and practical scenarios.",
    technical: [
      { q: "Explain bias-variance tradeoff.", a: "Bias is error from overly simplistic assumptions — high bias causes underfitting. Variance is error from sensitivity to small fluctuations — high variance causes overfitting. The tradeoff: as model complexity increases, bias decreases but variance increases. Goal: find optimal complexity that minimises total error (bias² + variance + irreducible error)." },
      { q: "What is the difference between L1 and L2 regularisation?", a: "L1 (Lasso) adds absolute value of weights to loss — encourages sparsity, can zero out features, good for feature selection. L2 (Ridge) adds squared weights — discourages large weights, smooths coefficients, handles multicollinearity better. Elastic Net combines both." },
      { q: "Explain how gradient descent works.", a: "Gradient descent minimises loss by iteratively moving in the direction of the negative gradient. Learning rate controls step size. Variants: Batch (full dataset), Stochastic (one sample), Mini-batch (small subset). Momentum, Adam, and RMSprop are adaptive optimisers." },
      { q: "What is the difference between precision and recall?", a: "Precision = TP / (TP + FP) — of predicted positives, how many are actually positive. Recall = TP / (TP + FN) — of actual positives, how many did we catch. F1-score is the harmonic mean. Use precision when false positives are costly; recall when false negatives are costly." },
      { q: "How do you handle imbalanced datasets?", a: "Techniques: (1) Resampling — SMOTE for oversampling minority, undersampling majority. (2) Class weights — penalise misclassification of minority class more. (3) Threshold tuning — adjust decision threshold based on business cost. (4) Use appropriate metrics — F1, AUC-PR, not just accuracy." },
      { q: "Explain CNN architecture for image classification.", a: "Input → Convolution layers (extract features using filters) → Activation (ReLU) → Pooling (reduce spatial dimensions) → Flatten → Fully Connected layers → Softmax output. Key hyperparameters: filter size, stride, padding, number of channels. Transfer learning with ResNet/EfficientNet is common in practice." },
    ],
    hr: [
      { q: "Tell me about yourself.", a: "Start with education, mention ML frameworks you know (TensorFlow, PyTorch, Scikit-learn), describe one end-to-end ML project from data collection to deployment, and express interest in production ML systems." },
      { q: "What is the most challenging ML project you have worked on?", a: "Use STAR. Focus on data quality issues, model selection, hyperparameter tuning, or deployment challenges. Emphasise what you learned and how you would approach it differently now." },
      { q: "How do you keep up with the latest ML research?", a: "Mention: arXiv papers, Papers With Code, ML conferences (NeurIPS, ICML), following researchers on Twitter/X, and implementing papers on weekends. Show genuine curiosity, not just passive reading." },
      { q: "How do you explain a complex model to a business stakeholder?", a: "Use analogies and visualisations. Focus on what the model does, not how. Explain feature importance in business terms. Discuss model limitations honestly. Provide confidence intervals or prediction explanations using SHAP/LIME." },
      { q: "Why ML engineering over data science?", a: "Show you understand the difference: DS focuses on exploration and insights; MLE focuses on building robust, scalable, production systems. Mention interest in MLOps, model serving, and system design." },
    ],
    problemSolving: [
      { q: "Design a recommendation system for an ecommerce platform.", a: "Hybrid approach: (1) Collaborative filtering — user-item interactions matrix, matrix factorisation (SVD/ALS). (2) Content-based — item features, TF-IDF, embeddings. (3) Cold start: popularity-based for new users, content-based for new items. (4) Real-time: use approximate nearest neighbours (ANN) for speed. (5) A/B test before full rollout." },
      { q: "Your model performs well on training data but poorly on test data. What do you do?", a: "Diagnose: (1) Check for overfitting — high train accuracy, low test accuracy. (2) Simplify model or add regularisation. (3) Check data leakage — features from future or target. (4) Increase training data or use data augmentation. (5) Cross-validation to assess generalisation. (6) Check for distribution shift between train and test." },
      { q: "How would you deploy an ML model to production?", a: "Steps: (1) Serialise model (Pickle/Joblib/ONNX). (2) Build REST API with FastAPI/Flask. (3) Containerise with Docker. (4) Deploy on cloud (AWS SageMaker, GCP AI Platform, or self-managed EC2/GKE). (5) Set up monitoring for data drift and model performance. (6) Implement CI/CD for retraining pipeline." },
      { q: "A fraud detection model has 99% accuracy but misses 30% of fraud cases. What is wrong?", a: "Accuracy is misleading on imbalanced data. The model likely predicts 'not fraud' for everything. Check: confusion matrix, precision, recall, F1, AUC-PR. Solution: use class weights, SMOTE, or cost-sensitive learning. Business cost of missing fraud is usually much higher than false alarm cost." },
    ],
    tipsForFreshers: [
      "Build 2-3 end-to-end projects: data collection → EDA → modelling → evaluation → deployment. GitHub repos with clear READMEs matter more than certificates.",
      "Learn MLOps basics: Docker, model versioning (MLflow), experiment tracking (Weights & Biases), and basic CI/CD.",
      "Understand the math behind algorithms — don't just call .fit(). Be ready to derive gradient descent or explain backpropagation on a whiteboard.",
      "Participate in Kaggle competitions. Even ranking in the top 50% is valuable experience. Write up your approach in a blog or notebook.",
      "Read 'Designing Machine Learning Systems' by Chip Huyen and 'Hands-On Machine Learning' by Aurélien Géron.",
      "Prepare for system design rounds — know how to scale model serving, handle batch vs real-time inference, and manage feature stores.",
    ],
  },
};

const VALID_ROLES = Object.keys(INTERVIEWS);

export async function generateStaticParams() {
  return VALID_ROLES.map((role) => ({ role }));
}

export async function generateMetadata({
  params,
}: {
  params: { role: string };
}): Promise<Metadata> {
  const data = INTERVIEWS[params.role];
  if (!data) return {};
  return genMeta({
    title: data.title,
    description: data.subtitle,
    path: `/interview-questions/${params.role}`,
  });
}

export default function InterviewQuestionsPage({ params }: { params: { role: string } }) {
  const data = INTERVIEWS[params.role];
  if (!data) notFound();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-lg text-indigo-600">⚡ ResumeAce AI</Link>
          <AuthCTAButton className="text-sm font-semibold bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
          Check My Resume Free
          </AuthCTAButton>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-400 mb-8">
          <Link href="/" className="hover:text-indigo-600 transition">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-indigo-600 transition">Resources</Link>
          <span>/</span>
          <span className="text-slate-600">{data.title}</span>
        </nav>

        {/* Hero */}
        <span className="text-xs font-semibold uppercase tracking-widest text-indigo-500 mb-3 block">Interview Prep</span>
        <h1 className="text-3xl font-extrabold text-slate-900 mb-3">{data.title}</h1>
        <p className="text-slate-500 text-lg mb-10">{data.subtitle}</p>

        {/* Technical Questions */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
              <Brain className="w-4 h-4 text-indigo-600" />
            </div>
            <h2 className="font-bold text-slate-900 text-lg">Technical Questions</h2>
          </div>
          <div className="space-y-4">
            {data.technical.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <div className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2 text-sm">{item.q}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HR Questions */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <Users className="w-4 h-4 text-emerald-600" />
            </div>
            <h2 className="font-bold text-slate-900 text-lg">HR & Behavioural Questions</h2>
          </div>
          <div className="space-y-4">
            {data.hr.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <div className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2 text-sm">{item.q}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Problem Solving */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
              <MessageSquare className="w-4 h-4 text-amber-600" />
            </div>
            <h2 className="font-bold text-slate-900 text-lg">Problem Solving & Case Questions</h2>
          </div>
          <div className="space-y-4">
            {data.problemSolving.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <div className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2 text-sm">{item.q}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tips for Freshers */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-blue-600" />
            </div>
            <h2 className="font-bold text-slate-900 text-lg">Tips for Freshers</h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <ul className="space-y-3">
              {data.tipsForFreshers.map((tip, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-extrabold text-white mb-2">Ready for your interview?</h3>
          <p className="text-indigo-100 text-sm mb-5">Upload your resume to ResumeAce AI and get ATS score + missing keywords before you apply.</p>
          <AuthCTAButton className="inline-flex items-center gap-2 bg-white text-indigo-700 font-bold px-5 py-2.5 rounded-xl hover:bg-indigo-50 transition text-sm">
          Check My Resume
          <ArrowRight className="w-4 h-4" />
          </AuthCTAButton>
        </div>
      </main>
    </div>
  );
}