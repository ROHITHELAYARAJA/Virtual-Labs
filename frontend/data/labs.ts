export interface LabResourceLink {
  title: string;
  source: "GeeksforGeeks" | "W3Schools" | "Official Docs" | "TutorialsPoint";
  url: string;
  description: string;
  category: string;
  materialId?: string;
}

export interface LabVideoPart {
  id: string;
  partNumber: number;
  title: string;
  duration?: string;
  url: string;
  description: string;
}

export interface VideoTimestamp {
  time: string;
  seconds: number;
  title: string;
  url: string;
  embedUrl?: string;
  category?: string;
  description?: string;
}

export interface LabTamilVideo {
  url: string;
  title: string;
  description: string;
  duration?: string;
  channel?: string;
  timestamps?: VideoTimestamp[];
}

export interface LabEnglishVideo {
  url: string;
  title: string;
  description: string;
  duration?: string;
  channel?: string;
  timestamps?: VideoTimestamp[];
}

export interface LabPlaylist {
  title: string;
  url: string;
  embedUrl?: string;
  channel?: string;
  language: "Tamil" | "English" | "Bilingual";
  videoCount?: string;
  description?: string;
}

export interface Lab {
  id: string;
  code: string;
  name: string;
  shortTitle: string;
  discipline: string;
  disciplineSlug: string;
  shortDesc: string;
  description: string;
  institute: string;
  department: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  experimentsCount: number;
  rating: number;
  ratingsCount: number;
  iconName: string;
  tags: string[];
  bannerGradient: string;
  videoUrl: string;
  englishVideo?: LabEnglishVideo;
  videoParts?: LabVideoPart[];
  tamilVideo?: LabTamilVideo;
  playlists?: LabPlaylist[];
  semester: string;
  resources?: LabResourceLink[];
}

export interface Discipline {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  labsCount: number;
  color: string;
  accentColor: string;
}

export const DISCIPLINES_DATA: Discipline[] = [
  {
    id: "aids",
    name: "Artificial Intelligence & Data Science",
    shortName: "AI & DS",
    description: "Department core curriculum encompassing C Programming, Python Programming, Algorithmics, Machine Intelligence, Neural Computing, Database Architectures, Operating Systems, Data Science, OOPS, Big Data, Cloud Infrastructure, and Network Protocols.",
    icon: "BrainCircuit",
    labsCount: 12,
    color: "from-blue-600/20 via-indigo-600/20 to-amber-500/20 text-blue-400",
    accentColor: "blue",
  },
];

export const LABS_DATA: Lab[] = [
  {
    id: "data-science-analytics",
    code: "AD8482",
    name: "Business Analytics Laboratory",
    shortTitle: "BAL",
    discipline: "Artificial Intelligence & Data Science",
    disciplineSlug: "aids",
    shortDesc: "Master descriptive, diagnostic, predictive, and prescriptive analytics: EDA, clustering, sentiment, predictive regression, decision trees, optimization, and Tableau dashboards.",
    description: "The Business Analytics Virtual Laboratory provides an interactive computational analytics suite: descriptive analytics, predictive regression and classification, time series forecasting, prescriptive LP optimization with PuLP, interactive Tableau dashboard design, and an end-to-end retail/fintech capstone project.",
    institute: "VSB Engineering College, Karur",
    department: "Department of Artificial Intelligence & Data Science",
    difficulty: "Intermediate",
    experimentsCount: 15,
    rating: 4.96,
    ratingsCount: 360,
    iconName: "BarChart3",
    tags: ["Descriptive Analytics", "Clustering", "Predictive Modeling", "Decision Trees", "Linear Programming", "Tableau", "Capstone"],
    bannerGradient: "from-violet-700 via-indigo-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/r-uOLxNrNk8",
    englishVideo: {
      url: "https://www.youtube-nocookie.com/embed/r-uOLxNrNk8",
      title: "Data Science & Business Analytics Complete English Lecture Suite",
      description: "Verified English tutorial suite covering Python data foundations (NumPy, Pandas, Matplotlib), descriptive and inferential statistics (frequency distributions, normal curves, correlation, regression, Z-test, T-test, ANOVA), model validation (R-squared, cross-validation, ROC-AUC), time series (decomposition & ARIMA), and Business Analytics tools (MS-Excel, preprocessing, PCA, Seaborn, Power BI, Power Query, Star Schema, DAX, KPI dashboards, and campus placement case study).",
      duration: "28 Verified Modules (Full Suite)",
      channel: "freeCodeCamp.org, StatQuest, Chandoo & More",
      timestamps: [
        { time: "Exp 1", seconds: 0, title: "Exp 1: Working with NumPy arrays", url: "https://www.youtube.com/watch?v=QUT1VHiLmmI", embedUrl: "https://www.youtube-nocookie.com/embed/QUT1VHiLmmI", category: "1. Python Data Foundations", description: "freeCodeCamp.org — Python NumPy Tutorial for Beginners (58m): array creation, vectorization, slicing, and broadcasting." },
        { time: "Exp 2", seconds: 0, title: "Exp 2: Working with Pandas data frames", url: "https://www.youtube.com/watch?v=vmEHCJofslg", embedUrl: "https://www.youtube-nocookie.com/embed/vmEHCJofslg", category: "1. Python Data Foundations", description: "Keith Galli — Complete Python Pandas Data Science Tutorial (60m): reading CSV/Excel, sorting, filtering, and groupby aggregations." },
        { time: "Exp 3", seconds: 0, title: "Exp 3: Basic plots using Matplotlib", url: "https://www.youtube.com/watch?v=UO98lJQ3QGI", embedUrl: "https://www.youtube-nocookie.com/embed/UO98lJQ3QGI", category: "1. Python Data Foundations", description: "Corey Schafer — Matplotlib Tutorial Part 1 (35m): creating and customizing line, bar, and styled plots." },
        { time: "Exp 4a", seconds: 0, title: "Exp 4a: Frequency distributions, Mean, Variance & SD", url: "https://www.youtube.com/watch?v=NhahVPv6CeM", embedUrl: "https://www.youtube-nocookie.com/embed/NhahVPv6CeM", category: "2. Descriptive & Inferential Statistics", description: "PreMath — Find the Mean, Variance, & Standard Deviation of Frequency Grouped Data Table (11m)." },
        { time: "Exp 4b", seconds: 0, title: "Exp 4b: Descriptive Statistics (Mean, Median, Mode, Variance & SD)", url: "https://www.youtube.com/watch?v=SplCk-t1BeA", embedUrl: "https://www.youtube-nocookie.com/embed/SplCk-t1BeA", category: "2. Descriptive & Inferential Statistics", description: "Grad Coach — Descriptive Statistics Full Tutorial with worked examples (13m)." },
        { time: "Exp 5a", seconds: 0, title: "Exp 5a: Normal Distribution Curves", url: "https://www.youtube.com/watch?v=rzFX5NWojp0", embedUrl: "https://www.youtube-nocookie.com/embed/rzFX5NWojp0", category: "2. Descriptive & Inferential Statistics", description: "StatQuest with Josh Starmer — The Normal Distribution, Clearly Explained (5m)." },
        { time: "Exp 5b", seconds: 0, title: "Exp 5b: Pearson Correlation & Scatter Plots", url: "https://www.youtube.com/watch?v=k7IctLRiZmo", embedUrl: "https://www.youtube-nocookie.com/embed/k7IctLRiZmo", category: "2. Descriptive & Inferential Statistics", description: "numiqo — Pearson Correlation Simply Explained with scatter plot interpretation (8m)." },
        { time: "Exp 6", seconds: 0, title: "Exp 6: Linear Regression", url: "https://www.youtube.com/watch?v=7ArmBVF2dCs", embedUrl: "https://www.youtube-nocookie.com/embed/7ArmBVF2dCs", category: "2. Descriptive & Inferential Statistics", description: "StatQuest with Josh Starmer — Linear Regression, Clearly Explained (27m): OLS, slope, intercept, and fit." },
        { time: "Exp 7", seconds: 0, title: "Exp 7: Z-test & Hypothesis Testing", url: "https://www.youtube.com/watch?v=zJ8e_wAWUzE", embedUrl: "https://www.youtube-nocookie.com/embed/zJ8e_wAWUzE", category: "2. Descriptive & Inferential Statistics", description: "The Organic Chemistry Tutor — Hypothesis Testing Problems: Z-Test & T-Statistics, One & Two Tailed Tests (14m)." },
        { time: "Exp 8", seconds: 0, title: "Exp 8: Student's T-test", url: "https://www.youtube.com/watch?v=pTmLQvMM-1M", embedUrl: "https://www.youtube-nocookie.com/embed/pTmLQvMM-1M", category: "2. Descriptive & Inferential Statistics", description: "Bozeman Science — Student's t-test (10m): comparing sample means, degrees of freedom, and critical values." },
        { time: "Exp 9", seconds: 0, title: "Exp 9: Analysis of Variance (ANOVA)", url: "https://www.youtube.com/watch?v=ITf4vHhyGpc", embedUrl: "https://www.youtube-nocookie.com/embed/ITf4vHhyGpc", category: "2. Descriptive & Inferential Statistics", description: "J David Eisenberg — Analysis of Variance (ANOVA) (5m): between-group vs within-group variance and F-statistic." },
        { time: "Exp 10a", seconds: 0, title: "Exp 10a: Linear Model Evaluation — R-Squared", url: "https://www.youtube.com/watch?v=bMccdk8EdGo", embedUrl: "https://www.youtube-nocookie.com/embed/bMccdk8EdGo", category: "3. Predictive Modeling & Time Series", description: "StatQuest with Josh Starmer — R-squared, Clearly Explained (11m): evaluating explained variance and regression fit." },
        { time: "Exp 10b", seconds: 0, title: "Exp 10b: Model Validation — Cross Validation", url: "https://www.youtube.com/watch?v=fSytzGwwBVw", embedUrl: "https://www.youtube-nocookie.com/embed/fSytzGwwBVw", category: "3. Predictive Modeling & Time Series", description: "StatQuest with Josh Starmer — Machine Learning Fundamentals: Cross Validation (6m)." },
        { time: "Exp 11a", seconds: 0, title: "Exp 11a: Building Logistic Regression Models", url: "https://www.youtube.com/watch?v=yIYKR4sgzI8", embedUrl: "https://www.youtube-nocookie.com/embed/yIYKR4sgzI8", category: "3. Predictive Modeling & Time Series", description: "StatQuest with Josh Starmer — Logistic Regression (9m): sigmoid curve, log-odds, and binary classification." },
        { time: "Exp 11b", seconds: 0, title: "Exp 11b: Validating Classifiers — ROC & AUC", url: "https://www.youtube.com/watch?v=4jRBRDbJemM", embedUrl: "https://www.youtube-nocookie.com/embed/4jRBRDbJemM", category: "3. Predictive Modeling & Time Series", description: "StatQuest with Josh Starmer — ROC and AUC, Clearly Explained (16m): thresholds, TPR/FPR, and classifier validation." },
        { time: "Exp 12a", seconds: 0, title: "Exp 12a: Time Series Decomposition in Python", url: "https://www.youtube.com/watch?v=MDAkgkWwtwM", embedUrl: "https://www.youtube-nocookie.com/embed/MDAkgkWwtwM", category: "3. Predictive Modeling & Time Series", description: "Ryan & Matt Data Science — Time Series Decomposition in Python: Trend, Seasonality, and Residuals Explained (21m)." },
        { time: "Exp 12b", seconds: 0, title: "Exp 12b: ARIMA Forecasting in Python", url: "https://www.youtube.com/watch?v=-aCF0_wfVwY", embedUrl: "https://www.youtube-nocookie.com/embed/-aCF0_wfVwY", category: "3. Predictive Modeling & Time Series", description: "Lianne and Justin — How to build ARIMA models in Python for time series forecasting (21m)." },
        { time: "BA 1", seconds: 0, title: "BA 1: MS-Excel Formulas & Numerical Functions", url: "https://www.youtube.com/watch?v=Y8xhrUa3KH4", embedUrl: "https://www.youtube-nocookie.com/embed/Y8xhrUa3KH4", category: "4. Business Analytics: Excel, PCA & Power BI", description: "Kevin Stratvert — Excel Formulas and Functions Full Course (53m): cell references, SUM, AVERAGE, MIN, MAX, IF, and lookups." },
        { time: "BA 2", seconds: 0, title: "BA 2: Data Pre-Processing & Handling Missing Data", url: "https://www.youtube.com/watch?v=P_iMSYQnqac", embedUrl: "https://www.youtube-nocookie.com/embed/P_iMSYQnqac", category: "4. Business Analytics: Excel, PCA & Power BI", description: "Krish Naik — Handling Missing Data Easily Explained (23m): imputation strategies for clean analytics pipelines." },
        { time: "BA 3", seconds: 0, title: "BA 3: Dimensionality Reduction — PCA Step-by-Step", url: "https://www.youtube.com/watch?v=FgakZw6K1QQ", embedUrl: "https://www.youtube-nocookie.com/embed/FgakZw6K1QQ", category: "4. Business Analytics: Excel, PCA & Power BI", description: "StatQuest with Josh Starmer — Principal Component Analysis (PCA), Step-by-Step (22m)." },
        { time: "BA 4", seconds: 0, title: "BA 4: Bivariate & Multivariate Analysis (EDA)", url: "https://www.youtube.com/watch?v=JG8GRlMjp3c", embedUrl: "https://www.youtube-nocookie.com/embed/JG8GRlMjp3c", category: "4. Business Analytics: Excel, PCA & Power BI", description: "Krish Naik — Univariate, Bivariate and Multivariate Analysis Part 1 (EDA) (13m)." },
        { time: "BA 5", seconds: 0, title: "BA 5: Advanced Visualization with Seaborn", url: "https://www.youtube.com/watch?v=6GUZXDef2U0", embedUrl: "https://www.youtube-nocookie.com/embed/6GUZXDef2U0", category: "4. Business Analytics: Excel, PCA & Power BI", description: "Derek Banas — Seaborn Tutorial Full Course (60m): box plots, violin plots, pair plots, and heatmaps." },
        { time: "BA 6", seconds: 0, title: "BA 6: Power BI Desktop Full Course", url: "https://www.youtube.com/watch?v=FwjaHCVNBWA", embedUrl: "https://www.youtube-nocookie.com/embed/FwjaHCVNBWA", category: "4. Business Analytics: Excel, PCA & Power BI", description: "Luke Barousse — Power BI for Data Analytics Full Course for Beginners (8h 24m)." },
        { time: "BA 7", seconds: 0, title: "BA 7: Power Query ETL & Data Preparation", url: "https://www.youtube.com/watch?v=MMdcczmULrU", embedUrl: "https://www.youtube-nocookie.com/embed/MMdcczmULrU", category: "4. Business Analytics: Excel, PCA & Power BI", description: "Chandoo — Power Query Beginner to PRO Masterclass (35m): extract, clean, transform, and load pipelines." },
        { time: "BA 8", seconds: 0, title: "BA 8: Data Modeling & Star Schema Relationships", url: "https://www.youtube.com/watch?v=4ePNrdxWtY0", embedUrl: "https://www.youtube-nocookie.com/embed/4ePNrdxWtY0", category: "4. Business Analytics: Excel, PCA & Power BI", description: "Chandoo — Learn Data Modelling & Star Schema for Power BI (22m): fact/dimension tables and 1-to-many joins." },
        { time: "BA 9", seconds: 0, title: "BA 9: Power BI DAX Measures & Calculations", url: "https://www.youtube.com/watch?v=waG_JhBgUpM", embedUrl: "https://www.youtube-nocookie.com/embed/waG_JhBgUpM", category: "4. Business Analytics: Excel, PCA & Power BI", description: "Kevin Stratvert — How to use Power BI DAX Tutorial (37m): measures, calculated columns, and filter context." },
        { time: "BA 10", seconds: 0, title: "BA 10: Power BI KPI Dashboard & Reporting", url: "https://www.youtube.com/watch?v=i3AR0gt9SHA", embedUrl: "https://www.youtube-nocookie.com/embed/i3AR0gt9SHA", category: "4. Business Analytics: Excel, PCA & Power BI", description: "Chandoo — Make an Incredible Finance KPI Dashboard with Power BI (22m): KPI visuals, slicers, and cross-filtering." },
        { time: "BA 11", seconds: 0, title: "BA 11: Case Study — Campus Placement Analysis", url: "https://www.youtube.com/watch?v=926yLGSK8bs", embedUrl: "https://www.youtube-nocookie.com/embed/926yLGSK8bs", category: "4. Business Analytics: Excel, PCA & Power BI", description: "Data Thinkers — Campus Placement Prediction Using Machine Learning (31m): end-to-end recruitment analytics case study." }
      ]
    },
    tamilVideo: {
      url: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4",
      title: "Data Science & Business Analytics Complete Tamil Lecture Suite",
      description: "Verified Tamil video suite combining focused per-experiment Tamil tutorials (NumPy, Matplotlib, Seaborn, Statistics, Z-test, T-test, ANOVA, Regression metrics, ROC-AUC, ARIMA, PCA, MS-Excel, Power BI, Power Query, Star Schema, DAX, Dashboards) with the 18+ hour AI Coach John Tamil Data Science masterclass chapters.",
      duration: "46 Verified Modules (Tamil)",
      channel: "AI Coach John, code io, Santhu Analytics & More",
      timestamps: [
        { time: "TA 1", seconds: 0, title: "NumPy Full Course in Tamil (Python for AI & DS)", url: "https://www.youtube.com/watch?v=XWzM1Gn2jvk", embedUrl: "https://www.youtube-nocookie.com/embed/XWzM1Gn2jvk", category: "1. Python Data Foundations (Tamil)", description: "code io - Tamil — NumPy Full Course in 3 Hours (2h 43m)." },
        { time: "4:30:29", seconds: 16229, title: "Data Analyst Tool – Pandas Deep Dive (Masterclass)", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=16229s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "1. Python Data Foundations (Tamil)", description: "AI Coach John (Tamil) — Pandas DataFrames, filtering, and aggregation deep dive." },
        { time: "TA 2", seconds: 0, title: "Matplotlib Full Course in Tamil", url: "https://www.youtube.com/watch?v=quAYRVoHAd4", embedUrl: "https://www.youtube-nocookie.com/embed/quAYRVoHAd4", category: "1. Python Data Foundations (Tamil)", description: "code io - Tamil — Matplotlib Full Course in 90 Minutes (1h 32m)." },
        { time: "TA 3", seconds: 0, title: "Seaborn Data Visualization in Tamil", url: "https://www.youtube.com/watch?v=2bLESc8KOgw", embedUrl: "https://www.youtube-nocookie.com/embed/2bLESc8KOgw", category: "1. Python Data Foundations (Tamil)", description: "Data Science with Keerthi — Data Visualization with Seaborn in Tamil (24m)." },
        { time: "TA 4", seconds: 0, title: "Descriptive Stats: Mean, Median, Mode, SD & Skewness", url: "https://www.youtube.com/watch?v=CgHG6COuZiw", embedUrl: "https://www.youtube-nocookie.com/embed/CgHG6COuZiw", category: "2. Statistics & Hypothesis Testing (Tamil)", description: "Tamil Exam Tutor — Mean, Median, Mode, Standard Deviation, Skewness, CV in Tamil (38m)." },
        { time: "TA 5", seconds: 0, title: "Normal Distribution in Tamil", url: "https://www.youtube.com/watch?v=sW5qpUre0Fg", embedUrl: "https://www.youtube-nocookie.com/embed/sW5qpUre0Fg", category: "2. Statistics & Hypothesis Testing (Tamil)", description: "4G Silver Academy தமிழ் — Normal Distribution Problem Walkthrough in Tamil (7m)." },
        { time: "TA 6", seconds: 0, title: "Correlation & Scatter Diagram in Tamil", url: "https://www.youtube.com/watch?v=Gr1ndqIN5i8", embedUrl: "https://www.youtube-nocookie.com/embed/Gr1ndqIN5i8", category: "2. Statistics & Hypothesis Testing (Tamil)", description: "frndz learning — Correlation and Scatter Diagram in Tamil (5m)." },
        { time: "TA 7", seconds: 0, title: "Testing of Hypothesis — Z-Test in Tamil", url: "https://www.youtube.com/watch?v=09cJBzXwZqk", embedUrl: "https://www.youtube-nocookie.com/embed/09cJBzXwZqk", category: "2. Statistics & Hypothesis Testing (Tamil)", description: "MATH THE IMMORTAL — Testing of Hypothesis: Z-test in Tamil (23m)." },
        { time: "TA 8", seconds: 0, title: "Testing of Hypothesis — Student's T-Test in Tamil", url: "https://www.youtube.com/watch?v=MEsGYavJZp4", embedUrl: "https://www.youtube-nocookie.com/embed/MEsGYavJZp4", category: "2. Statistics & Hypothesis Testing (Tamil)", description: "MATH THE IMMORTAL — Testing of Hypothesis: Student's t-test in Tamil (27m)." },
        { time: "TA 9", seconds: 0, title: "ANOVA — One-Way Classification in Tamil", url: "https://www.youtube.com/watch?v=EsLRh5n1emo", embedUrl: "https://www.youtube-nocookie.com/embed/EsLRh5n1emo", category: "2. Statistics & Hypothesis Testing (Tamil)", description: "BSM SCHOOL OF MATH — ANOVA One-Way Classification in Tamil (13m)." },
        { time: "TA 10", seconds: 0, title: "Linear Regression Metrics (MAE, MSE, RMSE, R²) in Tamil", url: "https://www.youtube.com/watch?v=v0ORD-zIZso", embedUrl: "https://www.youtube-nocookie.com/embed/v0ORD-zIZso", category: "3. Modeling, PCA & Time Series (Tamil)", description: "Data Science with Keerthi — Regression Performance Metrics: MAE, MSE, RMSE, R² & Adjusted R² (20m)." },
        { time: "TA 11", seconds: 0, title: "Logistic Regression Explained in Tamil", url: "https://www.youtube.com/watch?v=EEFCLYvV_e8", embedUrl: "https://www.youtube-nocookie.com/embed/EEFCLYvV_e8", category: "3. Modeling, PCA & Time Series (Tamil)", description: "Data Science with Keerthi — Logistic Regression with all formulas in Tamil (24m)." },
        { time: "TA 12", seconds: 0, title: "ROC-AUC Curve & Confusion Matrix in Tamil", url: "https://www.youtube.com/watch?v=hxtHT1juJNg", embedUrl: "https://www.youtube-nocookie.com/embed/hxtHT1juJNg", category: "3. Modeling, PCA & Time Series (Tamil)", description: "ArtificialIntelligenceTamil — ROC-AUC Curve and Confusion Matrix explained (3m)." },
        { time: "TA 13", seconds: 0, title: "Time Series Forecasting — ARIMA in Tamil", url: "https://www.youtube.com/watch?v=uZjz7Gzccvw", embedUrl: "https://www.youtube-nocookie.com/embed/uZjz7Gzccvw", category: "3. Modeling, PCA & Time Series (Tamil)", description: "Kishorelytics — ARIMA Explained Clearly in Time Series (Tamil) (19m)." },
        { time: "TA 14", seconds: 0, title: "Normalization & Standardization (MinMax / Z-Score)", url: "https://www.youtube.com/watch?v=POrcNP2Zhc8", embedUrl: "https://www.youtube-nocookie.com/embed/POrcNP2Zhc8", category: "3. Modeling, PCA & Time Series (Tamil)", description: "Data Science with Keerthi — Normalization & Standardization, Z-Score & MinMax Scaler in Tamil (20m)." },
        { time: "TA 15", seconds: 0, title: "Principal Component Analysis (PCA) in Tamil", url: "https://www.youtube.com/watch?v=zi2PdVyT8Bs", embedUrl: "https://www.youtube-nocookie.com/embed/zi2PdVyT8Bs", category: "3. Modeling, PCA & Time Series (Tamil)", description: "My Study Hour — Principal Component Analysis & Dimensionality Reduction in Tamil (15m)." },
        { time: "TA 16", seconds: 0, title: "Bivariate Analysis (EDA) in Tamil", url: "https://www.youtube.com/watch?v=v5qvJpe3FmE", embedUrl: "https://www.youtube-nocookie.com/embed/v5qvJpe3FmE", category: "3. Modeling, PCA & Time Series (Tamil)", description: "Murugan Tech World — Bivariate Analysis in Data Exploration and Visualization (9m)." },
        { time: "TA 17", seconds: 0, title: "Multivariate Analysis (EDA) in Tamil", url: "https://www.youtube.com/watch?v=Za_nzpyaIqk", embedUrl: "https://www.youtube-nocookie.com/embed/Za_nzpyaIqk", category: "3. Modeling, PCA & Time Series (Tamil)", description: "Murugan Tech World — Multivariate Analysis in Exploratory Data Analysis in Tamil (10m)." },
        { time: "TA 18", seconds: 0, title: "MS-Excel Basics for Beginners in Tamil", url: "https://www.youtube.com/watch?v=i2tMH43pplk", embedUrl: "https://www.youtube-nocookie.com/embed/i2tMH43pplk", category: "4. MS-Excel & Power BI Analytics (Tamil)", description: "CodePadi Tamil — Excel Full Course Day 1: Complete Basics for Beginners (29m)." },
        { time: "TA 19", seconds: 0, title: "Excel Formulas (SUM, AVERAGE, COUNT, ROUND) in Tamil", url: "https://www.youtube.com/watch?v=Q-3vXnaFCXw", embedUrl: "https://www.youtube-nocookie.com/embed/Q-3vXnaFCXw", category: "4. MS-Excel & Power BI Analytics (Tamil)", description: "Data with Tamil — Excel Basic Formulas Explained in Tamil (26m)." },
        { time: "TA 20", seconds: 0, title: "How to Import CSV File in Excel in Tamil", url: "https://www.youtube.com/watch?v=q0bgYMVxI3k", embedUrl: "https://www.youtube-nocookie.com/embed/q0bgYMVxI3k", category: "4. MS-Excel & Power BI Analytics (Tamil)", description: "Endless Knowledge — Importing CSV files into Excel in Tamil (12m)." },
        { time: "TA 21", seconds: 0, title: "Master Power BI Complete Course in Tamil", url: "https://www.youtube.com/watch?v=_sxHin3QjKs", embedUrl: "https://www.youtube-nocookie.com/embed/_sxHin3QjKs", category: "4. MS-Excel & Power BI Analytics (Tamil)", description: "AI Coach John (Tamil) — Complete Power BI Course from Zero to Advanced (3h 51m)." },
        { time: "TA 22", seconds: 0, title: "Power Query Editor End-to-End in Tamil", url: "https://www.youtube.com/watch?v=NnSKm65TZWc", embedUrl: "https://www.youtube-nocookie.com/embed/NnSKm65TZWc", category: "4. MS-Excel & Power BI Analytics (Tamil)", description: "Santhu Analytics — Power Query Editor in Power BI End-to-End in Tamil (53m)." },
        { time: "TA 23", seconds: 0, title: "Star Schema Data Modeling in Power BI (Tamil)", url: "https://www.youtube.com/watch?v=BHHQAdZw4fU", embedUrl: "https://www.youtube-nocookie.com/embed/BHHQAdZw4fU", category: "4. MS-Excel & Power BI Analytics (Tamil)", description: "BI Brilliance Tamil — Star Schema Data Modeling Explained in Tamil (9m)." },
        { time: "TA 24", seconds: 0, title: "Power BI DAX Functions (Measure vs Column) in Tamil", url: "https://www.youtube.com/watch?v=gr-39OIgbLc", embedUrl: "https://www.youtube-nocookie.com/embed/gr-39OIgbLc", category: "4. MS-Excel & Power BI Analytics (Tamil)", description: "Santhu Analytics — Basic Power BI DAX Functions & Overview in Tamil (14m)." },
        { time: "TA 25", seconds: 0, title: "Power BI Slicers, Drilldown & Report Design in Tamil", url: "https://www.youtube.com/watch?v=f027DXvCLv0", embedUrl: "https://www.youtube-nocookie.com/embed/f027DXvCLv0", category: "4. MS-Excel & Power BI Analytics (Tamil)", description: "BI Brilliance Tamil — Slicers, Drilldown & Dashboard Design Tips in Tamil (6m)." },
        { time: "TA 26", seconds: 0, title: "Build KPIs using DAX in Power BI (Tamil)", url: "https://www.youtube.com/watch?v=SeLKTQGiIoA", embedUrl: "https://www.youtube-nocookie.com/embed/SeLKTQGiIoA", category: "4. MS-Excel & Power BI Analytics (Tamil)", description: "BI Brilliance Tamil — Build KPIs using DAX in Power BI Real Project (6m)." },
        { time: "TA 27", seconds: 0, title: "Power BI HR Analysis Dashboard Project in Tamil", url: "https://www.youtube.com/watch?v=2z0XYYjXkBw", embedUrl: "https://www.youtube-nocookie.com/embed/2z0XYYjXkBw", category: "4. MS-Excel & Power BI Analytics (Tamil)", description: "Santhu Analytics — Power BI Realtime HR Analysis Dashboard Project in Tamil (60m)." },
        { time: "TA 28", seconds: 0, title: "End-to-End Power BI Analytics Project in Tamil", url: "https://www.youtube.com/watch?v=VuSjJnsmBxE", embedUrl: "https://www.youtube-nocookie.com/embed/VuSjJnsmBxE", category: "4. MS-Excel & Power BI Analytics (Tamil)", description: "BI Brilliance Tamil — SQL to Power BI Dashboard End-to-End Real Project (1h 30m)." },
        { time: "00:00", seconds: 0, title: "Masterclass: Introduction", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "10:36", seconds: 636, title: "Masterclass: Agenda of the Course", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=636s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "31:29", seconds: 1889, title: "Masterclass: Python Installation and Exploration", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=1889s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "46:58", seconds: 2818, title: "Masterclass: Python Basics + Data Types", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=2818s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "1:05:32", seconds: 3932, title: "Masterclass: For Loop & While Loop", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=3932s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "1:18:30", seconds: 4710, title: "Masterclass: Conditional Statements and Functions", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=4710s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "2:03:35", seconds: 7415, title: "Masterclass: Python Libraries – Complete Explanation", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=7415s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "2:43:48", seconds: 9828, title: "Masterclass: Recap + Python Data Structures", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=9828s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "6:35:48", seconds: 23748, title: "Masterclass: Data Cleaning Techniques", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=23748s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "8:12:22", seconds: 29542, title: "Masterclass: Data Visualization", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=29542s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "10:22:40", seconds: 37360, title: "Masterclass: Statistics", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=37360s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "11:30:45", seconds: 41445, title: "Masterclass: Hypothesis and Statistical Testing", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=41445s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "13:24:09", seconds: 48249, title: "Masterclass: Machine Learning Introduction", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=48249s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "13:59:36", seconds: 50376, title: "Masterclass: Linear Regression in Tamil", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=50376s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "15:34:20", seconds: 56060, title: "Masterclass: Logistic Regression", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=56060s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "16:02:06", seconds: 57726, title: "Masterclass: Streamlit Deployment", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=57726s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" },
        { time: "17:16:45", seconds: 62205, title: "Masterclass: K-Means Clustering", url: "https://www.youtube.com/watch?v=k6HOBjkUkE4&t=62205s", embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4", category: "5. AI Coach John Masterclass (18h+)" }
      ]
    },
    playlists: [
      {
        title: "Data Science & Machine Learning 18+ Hour Master Course (Tamil)",
        url: "https://www.youtube.com/watch?v=k6HOBjkUkE4",
        embedUrl: "https://www.youtube-nocookie.com/embed/k6HOBjkUkE4",
        language: "Tamil",
        channel: "AI Coach John (Tamil)",
        videoCount: "18h 20m (18 Technical Chapters)",
        description: "Python, Pandas, Data Cleaning, Visualization, Statistics, Hypothesis Testing, Regression, Streamlit & K-Means."
      },
      {
        title: "Data Analyst Bootcamp (SQL, Tableau, Power BI, Python, Excel, Pandas)",
        url: "https://www.youtube.com/watch?v=PSNXoAs2FtQ",
        embedUrl: "https://www.youtube-nocookie.com/embed/PSNXoAs2FtQ",
        language: "English",
        channel: "freeCodeCamp.org",
        videoCount: "19h 23m Full Course",
        description: "Complete Business Analytics bootcamp covering Excel, SQL, Tableau, Power BI, Python, Pandas, and portfolio projects."
      },
      {
        title: "Data Analysis with Python (NumPy, Pandas, Matplotlib, Seaborn)",
        url: "https://www.youtube.com/watch?v=r-uOLxNrNk8",
        embedUrl: "https://www.youtube-nocookie.com/embed/r-uOLxNrNk8",
        language: "English",
        channel: "freeCodeCamp.org",
        videoCount: "4h 22m Full Course",
        description: "Comprehensive Python statistical computing and exploratory visualization with NumPy, Pandas, Matplotlib, and Seaborn."
      }
    ],
    semester: "Semester 4",
    resources: [
      {
        title: "NumPy Tutorial — Vectorized Data Processing in Python",
        source: "GeeksforGeeks",
        url: "/resources/data-science-numpy-gfg",
        materialId: "data-science-numpy-gfg",
        description: "Multi-dimensional array slicing, matrix vectorization, broadcasting rules, and linear algebra.",
        category: "NumPy"
      },
      {
        title: "Pandas DataFrame & Data Science Complete Handbook",
        source: "GeeksforGeeks",
        url: "/resources/data-science-pandas-gfg",
        materialId: "data-science-pandas-gfg",
        description: "DataFrames, Series manipulation, missing value imputation, grouping, and aggregations.",
        category: "Pandas"
      },
      {
        title: "Hypothesis Testing in Python (Z-test, T-test, ANOVA)",
        source: "GeeksforGeeks",
        url: "/resources/data-science-stats-gfg",
        materialId: "data-science-stats-gfg",
        description: "Formulation of null/alternate hypotheses, p-value calculations, and significance testing using SciPy.",
        category: "Statistics"
      },
      {
        title: "W3Schools Python Data Science & Matplotlib Guide",
        source: "W3Schools",
        url: "/resources/data-science-w3schools",
        materialId: "data-science-w3schools",
        description: "Interactive data visualization, scatter plots, normal distribution curves, and linear models.",
        category: "Interactive Data Science"
      }
    ]
  },

  {
    id: "computer-networks",
    code: "AD8581",
    name: "Computer Networks Laboratory",
    shortTitle: "CNL",
    discipline: "Artificial Intelligence & Data Science",
    disciplineSlug: "aids",
    shortDesc: "Hands-on packet sniffing (Wireshark, tcpdump), TCP/UDP socket programming, DNS resolution, ARP/RARP simulation, routing algorithms, and CRC error correction.",
    description: "Welcome to the Computer Networks Virtual Laboratory. Explore network protocol analysis using tcpdump/Wireshark, build TCP web clients and chat servers, simulate UDP DNS resolution, study ARP/RARP translation, simulate Distance Vector/Link State routing, and verify CRC error detection.",
    institute: "VSB Engineering College, Karur",
    department: "Department of Artificial Intelligence & Data Science",
    difficulty: "Intermediate",
    experimentsCount: 10,
    rating: 4.91,
    ratingsCount: 290,
    iconName: "Network",
    tags: ["tcpdump", "Wireshark", "TCP Sockets", "UDP DNS", "ARP/RARP", "Routing", "CRC"],
    bannerGradient: "from-amber-600 via-orange-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/IPvYjXCsTg8",
    englishVideo: {
      "url": "https://www.youtube-nocookie.com/embed/IPvYjXCsTg8",
      "title": "Computer Networks Complete English Lecture Suite (AD8581 — 10 Experiments)",
      "description": "Verified English Computer Networks lab suite replacing fabricated offsets inside IPvYjXCsTg8 with dedicated standalone tutorials per experiment (tcpdump, netstat, Python HTTP/TCP/UDP sockets, DNS, Wireshark, ARP/RARP, TCP congestion control, Bellman-Ford DVR, Dijkstra LSR, CRC, and subnetting).",
      "duration": "18 Verified Modules (incl. 4h 06m course)",
      "channel": "Kunal Kushwaha, Jim Kurose, HackerSploit, David Bombal, Neso Academy & More",
      "timestamps": [
        {
          "time": "Full Course",
          "seconds": 0,
          "title": "Overview: Computer Networking Full Course (OSI & TCP/IP)",
          "url": "https://www.youtube.com/watch?v=IPvYjXCsTg8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/IPvYjXCsTg8",
          "category": "0. Core Networking Overview",
          "description": "Kunal Kushwaha — Computer Networking Full Course - OSI Model Deep Dive with Real Life Examples (4h 06m): OSI 7-layer model, TCP/IP, HTTP, DNS, UDP, TCP 3-way handshake, IP, NAT."
        },
        {
          "time": "Exp 1a",
          "seconds": 0,
          "title": "Exp 1a: tcpdump — Packet Capture & Analysis",
          "url": "https://www.youtube.com/watch?v=1lDfCRM6dWk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/1lDfCRM6dWk",
          "category": "1. Network CLI & Packet Analysis",
          "description": "HackerSploit — tcpdump - Traffic Capture & Analysis (23m 20s): Capturing ICMP/TCP/UDP traffic on interfaces with tcpdump filters."
        },
        {
          "time": "Exp 1b",
          "seconds": 0,
          "title": "Exp 1b: netstat Network Administration Commands",
          "url": "https://www.youtube.com/watch?v=bxFwpm4IobU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/bxFwpm4IobU",
          "category": "1. Network CLI & Packet Analysis",
          "description": "HackerSploit — Netstat Commands - Network Administration Tutorial (16m 19s): Inspecting active listening ports, sockets, and routing tables."
        },
        {
          "time": "Exp 2",
          "seconds": 0,
          "title": "Exp 2: HTTP Web Client Using Python TCP Sockets",
          "url": "https://www.youtube.com/watch?v=Fxgw_BxZg2I",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Fxgw_BxZg2I",
          "category": "2. Socket Programming (TCP & UDP)",
          "description": "Chuck Severance — DJ 02.04 Simple Python HTTP Client with Sockets (8:39) (8m 39s): Connecting on port 80, sending HTTP/1.0 GET, and parsing response bytes."
        },
        {
          "time": "Exp 3a",
          "seconds": 0,
          "title": "Exp 3a: Multi-Client TCP Chat Room in Python",
          "url": "https://www.youtube.com/watch?v=3UOyky9sEQY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/3UOyky9sEQY",
          "category": "2. Socket Programming (TCP & UDP)",
          "description": "NeuralNine — Simple TCP Chat Room in Python (25m 38s): Building a threaded TCP chat server and client with Python sockets."
        },
        {
          "time": "Exp 3b",
          "seconds": 0,
          "title": "Exp 3b: Python Socket Programming Tutorial",
          "url": "https://www.youtube.com/watch?v=3QiPPX-KeSc",
          "embedUrl": "https://www.youtube-nocookie.com/embed/3QiPPX-KeSc",
          "category": "2. Socket Programming (TCP & UDP)",
          "description": "Tech With Tim — Python Socket Programming Tutorial (49m 43s): Multi-client socket lifecycle: bind, listen, accept, threading."
        },
        {
          "time": "Exp 4a",
          "seconds": 0,
          "title": "Exp 4a: Implement DNS Server Using UDP Sockets in Python",
          "url": "https://www.youtube.com/watch?v=Um_oIBPs48w",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Um_oIBPs48w",
          "category": "2. Socket Programming (TCP & UDP)",
          "description": "Preethi J — 6. Implement DNS server using UDP sockets in Python |Computer Networks Lab | #dns,#udp socket (7m 18s): Hands-on lab demo implementing UDP DNS hostname-to-IP resolution."
        },
        {
          "time": "Exp 4b",
          "seconds": 0,
          "title": "Exp 4b: How DNS Works (Conceptual Deep Dive)",
          "url": "https://www.youtube.com/watch?v=uOfonONtIuk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/uOfonONtIuk",
          "category": "2. Socket Programming (TCP & UDP)",
          "description": "Computerphile — How DNS Works - Computerphile (8m 04s): Recursive vs authoritative DNS resolution explained by Dr. Mike Pound."
        },
        {
          "time": "Exp 4c",
          "seconds": 0,
          "title": "Exp 4c: UDP Client/Server Socket in Python",
          "url": "https://www.youtube.com/watch?v=RrywtW7nn2w",
          "embedUrl": "https://www.youtube-nocookie.com/embed/RrywtW7nn2w",
          "category": "2. Socket Programming (TCP & UDP)",
          "description": "ProgrammingKnowledge — Python Socket Programming Tutorial 9 - UDP Client/Server Socket in Python with Example (11m 39s): Datagram socket sendto/recvfrom implementation in Python."
        },
        {
          "time": "Exp 5",
          "seconds": 0,
          "title": "Exp 5: Wireshark Packet Capture & Protocol Dissection",
          "url": "https://www.youtube.com/watch?v=9CY42I04MFw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/9CY42I04MFw",
          "category": "1. Network CLI & Packet Analysis",
          "description": "David Bombal — Free Wireshark and Ethical Hacking Course: Video #1 (16m 54s): Inspecting live Ethernet, IP, TCP, and HTTP frames in Wireshark."
        },
        {
          "time": "Exp 6",
          "seconds": 0,
          "title": "Exp 6: ARP & RARP Protocol Explained",
          "url": "https://www.youtube.com/watch?v=Yv1oznFo8RE",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Yv1oznFo8RE",
          "category": "3. Data Link, ARP & Error Control",
          "description": "CodeLucky — ARP & RARP Explained: Address Resolution Protocol for Beginners (8m 07s): IP-to-MAC broadcast resolution, ARP cache tables, and reverse ARP."
        },
        {
          "time": "Exp 7",
          "seconds": 0,
          "title": "Exp 7: TCP Congestion Control — Slow Start vs Avoidance",
          "url": "https://www.youtube.com/watch?v=r9kbjAN2788",
          "embedUrl": "https://www.youtube-nocookie.com/embed/r9kbjAN2788",
          "category": "4. Transport & Routing Protocols",
          "description": "Hussein Nasser — Slow Start vs Congestion Avoidance in TCP (10m 08s): Congestion window (cwnd), ssthresh, and packet-loss backoff dynamics."
        },
        {
          "time": "Exp 7b",
          "seconds": 0,
          "title": "Exp 7b: TCP Congestion Control — Slow Start & AIMD",
          "url": "https://www.youtube.com/watch?v=iQ32XHqtPPk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iQ32XHqtPPk",
          "category": "4. Transport & Routing Protocols",
          "description": "Dr. Joanne Skiles — TCP Congestion Control Explained: Slow Start and AIMD (5m 48s): Additive Increase / Multiplicative Decrease and sawtooth throughput."
        },
        {
          "time": "Exp 8",
          "seconds": 0,
          "title": "Exp 8: TCP Reliable Byte Stream & Flow Control",
          "url": "https://www.youtube.com/watch?v=4IMc3CaMhyY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/4IMc3CaMhyY",
          "category": "4. Transport & Routing Protocols",
          "description": "Ben Eater — TCP: Transmission control protocol | Networking tutorial (12 of 13) (8m 28s): How TCP delivers ordered, reliable byte streams compared to UDP."
        },
        {
          "time": "Exp 9a",
          "seconds": 0,
          "title": "Exp 9a: Distance Vector Routing (Bellman-Ford)",
          "url": "https://www.youtube.com/watch?v=jJU2AVX6gpU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/jJU2AVX6gpU",
          "category": "4. Transport & Routing Protocols",
          "description": "JimKurose — 5.2-2 Bellman Ford Distance Vector Routing (updated) (21m 55s): Kurose & Ross textbook lecture on Bellman-Ford DVR routing."
        },
        {
          "time": "Exp 9b",
          "seconds": 0,
          "title": "Exp 9b: Link State Routing (Dijkstra Algorithm)",
          "url": "https://www.youtube.com/watch?v=bdh2kfgxVuw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/bdh2kfgxVuw",
          "category": "4. Transport & Routing Protocols",
          "description": "JimKurose — 5.2 Routing algorithms: link state routing (20m 18s): Kurose & Ross textbook lecture on Dijkstra link-state shortest path."
        },
        {
          "time": "Exp 10",
          "seconds": 0,
          "title": "Exp 10: Cyclic Redundancy Check (CRC) Error Detection",
          "url": "https://www.youtube.com/watch?v=A9g6rTMblz4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/A9g6rTMblz4",
          "category": "3. Data Link, ARP & Error Control",
          "description": "Neso Academy — Cyclic Redundancy Check (CRC) - Part 1 (9m 07s): Modulo-2 polynomial division, generator key, and sender/receiver CRC checks."
        },
        {
          "time": "Bonus",
          "seconds": 0,
          "title": "Bonus: Subnet Mask & CIDR Addressing Explained",
          "url": "https://www.youtube.com/watch?v=s_Ntt6eTn94",
          "embedUrl": "https://www.youtube-nocookie.com/embed/s_Ntt6eTn94",
          "category": "3. Data Link, ARP & Error Control",
          "description": "PowerCert Animated Videos — Subnet Mask - Explained (17m 54s): IPv4 subnetting, bitmasks, network/broadcast addresses, and host ranges."
        }
      ]
    },
    tamilVideo: {
      "url": "https://www.youtube-nocookie.com/embed/zD8wohsegTA",
      "title": "Computer Networks Complete Tamil Lecture Suite (AD8581 — code io - Tamil + Labs)",
      "description": "Complete Tamil Computer Networks lecture suite built on code io - Tamil's 19h 31m full course plus focused Tamil lab modules covering Wireshark, Python/Java sockets, CRC, ARP/RARP, TCP vs UDP, DVR, LSR, Congestion Control, DNS, and Subnetting.",
      "duration": "24 Modules (incl. 19h 31m full course)",
      "channel": "code io - Tamil, Rubik's Hacker, PyTechTamil, 4G Silver Academy தமிழ் & More",
      "timestamps": [
        {
          "time": "TA 1",
          "seconds": 0,
          "title": "Ep 1: Introduction to Networking (Tamil)",
          "url": "https://www.youtube.com/watch?v=yiIpBNBl4bc",
          "embedUrl": "https://www.youtube-nocookie.com/embed/yiIpBNBl4bc",
          "category": "1. Networking Basics & Models (Tamil)",
          "description": "code io - Tamil — Introduction to Networking | Computer Networks - Ep 1 | Tamil | code io - Tamil (14m 21s): Standalone Ep 1 introduction to computer networks."
        },
        {
          "time": "TA 2",
          "seconds": 0,
          "title": "Ep 4: OSI Model — 7 Layers Explained (Tamil)",
          "url": "https://www.youtube.com/watch?v=DTQ8_AO7Tfg",
          "embedUrl": "https://www.youtube-nocookie.com/embed/DTQ8_AO7Tfg",
          "category": "1. Networking Basics & Models (Tamil)",
          "description": "code io - Tamil — OSI Model Explained 7 Layers | Computer Networks - Ep 4 | Tamil | code io - Tamil (25m 04s): Detailed walkthrough of all 7 OSI layers."
        },
        {
          "time": "TA 3",
          "seconds": 0,
          "title": "Ep 13: TCP/IP Protocol Suite (Tamil)",
          "url": "https://www.youtube.com/watch?v=IPPB8T0IMHA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/IPPB8T0IMHA",
          "category": "1. Networking Basics & Models (Tamil)",
          "description": "code io - Tamil — TCP/IP Protocol Suite | Computer Networks - Ep 13 | Tamil | code io - Tamil (10m 34s): TCP/IP layered architecture mapped to OSI."
        },
        {
          "time": "TA 4",
          "seconds": 0,
          "title": "IP, MAC, ARP, Subnetting & Routing Basics (Tamil)",
          "url": "https://www.youtube.com/watch?v=rlPs2dy2AVk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/rlPs2dy2AVk",
          "category": "1. Networking Basics & Models (Tamil)",
          "description": "Simply Byte - Tamil — Networking Basics Explained in Tamil | IP Address, MAC Address, ARP, Subnetting & Routing (11m 19s): Beginner overview tying together IP, MAC, ARP, and routing."
        },
        {
          "time": "TA 5",
          "seconds": 0,
          "title": "Ep 17: ARP & RARP Protocols (Tamil)",
          "url": "https://www.youtube.com/watch?v=EXp_MtHdvsM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/EXp_MtHdvsM",
          "category": "2. Data Link, Error Control & Addressing (Tamil)",
          "description": "code io - Tamil — Address Resolution Protocol (ARP & RARP) | Computer Networks - Ep 17 | code io - Tamil (14m 47s): Address Resolution Protocol and Reverse ARP."
        },
        {
          "time": "TA 6",
          "seconds": 0,
          "title": "Ep 19: Flow Control — Stop-and-Wait & Sliding Window (Tamil)",
          "url": "https://www.youtube.com/watch?v=w1nSFuQdQP8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/w1nSFuQdQP8",
          "category": "2. Data Link, Error Control & Addressing (Tamil)",
          "description": "code io - Tamil — Flow Control Stop & Wait, Piggy Banking Sliding Window | Computer Networks - Ep 19 | code io - Tamil (19m 42s): Stop-and-wait, piggybacking, and sliding window protocols."
        },
        {
          "time": "TA 7",
          "seconds": 0,
          "title": "Cyclic Redundancy Check (CRC) Error Detection (Tamil)",
          "url": "https://www.youtube.com/watch?v=X4QFQ20GY-4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/X4QFQ20GY-4",
          "category": "2. Data Link, Error Control & Addressing (Tamil)",
          "description": "BECAUSE — Cyclic Redundancy Check Part 1 in Tamil (15m 58s): Polynomial division and CRC remainder calculation."
        },
        {
          "time": "TA 8",
          "seconds": 0,
          "title": "IPv4 Subnetting & CIDR Calculation (Tamil)",
          "url": "https://www.youtube.com/watch?v=c6ENgy21hyI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/c6ENgy21hyI",
          "category": "2. Data Link, Error Control & Addressing (Tamil)",
          "description": "Learn Tech — Subnetting | Networking Tutorial | Tamil (23m 52s): Subnet masks, network IDs, and host ranges."
        },
        {
          "time": "TA 9",
          "seconds": 0,
          "title": "Ep 37: Distance Vector Routing & Bellman-Ford (Tamil)",
          "url": "https://www.youtube.com/watch?v=S6RkhsIMJHc",
          "embedUrl": "https://www.youtube-nocookie.com/embed/S6RkhsIMJHc",
          "category": "3. Routing & Transport Protocols (Tamil)",
          "description": "code io - Tamil — Distance Vector Routing, Bellman Ford, Unicast Routing | Computer Networks - Ep 37 | code io - Tamil (29m 36s): Routing table updates, Bellman-Ford, and count-to-infinity."
        },
        {
          "time": "TA 10",
          "seconds": 0,
          "title": "Ep 38: Link State Routing & Path Vector (Tamil)",
          "url": "https://www.youtube.com/watch?v=FNIiTmiLmRQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/FNIiTmiLmRQ",
          "category": "3. Routing & Transport Protocols (Tamil)",
          "description": "code io - Tamil — Link State Routing, Path Vector Routing | Computer Networks - Ep 38 | code io - Tamil (25m 41s): Link-state advertisements, OSPF, and Dijkstra shortest path."
        },
        {
          "time": "TA 11",
          "seconds": 0,
          "title": "Dijkstra's Algorithm for Link State Routing (Tamil)",
          "url": "https://www.youtube.com/watch?v=NlNHk3xA5Qc",
          "embedUrl": "https://www.youtube-nocookie.com/embed/NlNHk3xA5Qc",
          "category": "3. Routing & Transport Protocols (Tamil)",
          "description": "Karthigai Selvi S — Linked State Routing (Dijkstra's Algorithm)  -  Tamil (8m 54s): Step-by-step shortest path tree example."
        },
        {
          "time": "TA 12",
          "seconds": 0,
          "title": "Ep 44: UDP — User Datagram Protocol (Tamil)",
          "url": "https://www.youtube.com/watch?v=6XMFtsLwk1c",
          "embedUrl": "https://www.youtube-nocookie.com/embed/6XMFtsLwk1c",
          "category": "3. Routing & Transport Protocols (Tamil)",
          "description": "code io - Tamil — UDP User Datagram Protocol | Transport Layer Protocols | Computer Networks - Ep 44 | code io - Tamil (21m 46s): Connectionless UDP header format and use cases."
        },
        {
          "time": "TA 13",
          "seconds": 0,
          "title": "Ep 45: TCP — Services, Segments & Header Format (Tamil)",
          "url": "https://www.youtube.com/watch?v=PsU_mElQYS8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/PsU_mElQYS8",
          "category": "3. Routing & Transport Protocols (Tamil)",
          "description": "code io - Tamil — TCP Explained, Services, Segments & TCP Header Format | Computer Networks - Ep 45 | code io - Tamil (22m 40s): TCP headers, ports, sequence numbers, and ACKs."
        },
        {
          "time": "TA 14",
          "seconds": 0,
          "title": "TCP vs UDP Differences (Tamil)",
          "url": "https://www.youtube.com/watch?v=-5DRsP9ru68",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-5DRsP9ru68",
          "category": "3. Routing & Transport Protocols (Tamil)",
          "description": "Simple Networkings — #05 TCP vs UDP Tamil | TCP vs UDP Differences in Tamil | TCP and UDP Explained Tamil (8m 30s): Side-by-side comparison of reliability, speed, and headers."
        },
        {
          "time": "TA 15",
          "seconds": 0,
          "title": "Ep 49: TCP Congestion Management & Avoidance (Tamil)",
          "url": "https://www.youtube.com/watch?v=gY8cW5ttdF0",
          "embedUrl": "https://www.youtube-nocookie.com/embed/gY8cW5ttdF0",
          "category": "3. Routing & Transport Protocols (Tamil)",
          "description": "code io - Tamil — TCP Congestion Management & Avoidance | Computer Networks - Ep 49 | code io - Tamil (26m 55s): Slow start, congestion avoidance, and window backoff."
        },
        {
          "time": "TA 16",
          "seconds": 0,
          "title": "Ep 62: DNS — Domain Name System (Tamil)",
          "url": "https://www.youtube.com/watch?v=MV9tu1STBWo",
          "embedUrl": "https://www.youtube-nocookie.com/embed/MV9tu1STBWo",
          "category": "4. Application Layer, Sockets & Wireshark (Tamil)",
          "description": "code io - Tamil — DNS Domain Name System | Computer Networks - Ep 62 | code io - Tamil (44m 59s): DNS hierarchy, resolvers, and record lookup flow."
        },
        {
          "time": "TA 17",
          "seconds": 0,
          "title": "Socket Programming with Python (Tamil)",
          "url": "https://www.youtube.com/watch?v=5I7VnenOu34",
          "embedUrl": "https://www.youtube-nocookie.com/embed/5I7VnenOu34",
          "category": "4. Application Layer, Sockets & Wireshark (Tamil)",
          "description": "PyTechTamil — What is a socket explained in Tamil | socket programming with python in Tamil (14m 05s): Creating client-server sockets in Python."
        },
        {
          "time": "TA 18",
          "seconds": 0,
          "title": "Socket Programming — TCP Network Programming (Tamil)",
          "url": "https://www.youtube.com/watch?v=kbMLCtqRF7k",
          "embedUrl": "https://www.youtube-nocookie.com/embed/kbMLCtqRF7k",
          "category": "4. Application Layer, Sockets & Wireshark (Tamil)",
          "description": "code io - Tamil — What is Socket Programming ? | Network Programming -1 | Advanced Java | Tamil | code io (19m 52s): Sockets, IP/port binding, and TCP stream communication."
        },
        {
          "time": "TA 19",
          "seconds": 0,
          "title": "Socket Programming — UDP Datagrams (Tamil)",
          "url": "https://www.youtube.com/watch?v=PywQ5gNP-bw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/PywQ5gNP-bw",
          "category": "4. Application Layer, Sockets & Wireshark (Tamil)",
          "description": "code io - Tamil — Socket Programming - UDP | Network Programming -2 | Advanced Java | Tamil | code io (12m 31s): Datagram socket programming for UDP clients and servers."
        },
        {
          "time": "TA 20",
          "seconds": 0,
          "title": "Capturing TCP & UDP Packets with Wireshark (Tamil)",
          "url": "https://www.youtube.com/watch?v=lkdhR4BjFoc",
          "embedUrl": "https://www.youtube-nocookie.com/embed/lkdhR4BjFoc",
          "category": "4. Application Layer, Sockets & Wireshark (Tamil)",
          "description": "Rubik's Hacker — Capturing TCP & UDP Packets - Wireshark - Traffic Capturing | [ தமிழில் ] (9m 51s): Live traffic capture and packet inspection in Wireshark."
        },
        {
          "time": "5:15:55",
          "seconds": 18955,
          "title": "Full Course: CRC, Single/Burst Errors & Parity (Tamil)",
          "url": "https://www.youtube.com/watch?v=zD8wohsegTA&t=18955s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zD8wohsegTA?start=18955",
          "category": "5. code io 19.5h CN Full Course Chapters",
          "description": "code io - Tamil — Official chapter at 05:15:55 (of 19:31:10)."
        },
        {
          "time": "10:09:46",
          "seconds": 36586,
          "title": "Full Course: ICMPv4 (ping / traceroute protocol) (Tamil)",
          "url": "https://www.youtube.com/watch?v=zD8wohsegTA&t=36586s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zD8wohsegTA?start=36586",
          "category": "5. code io 19.5h CN Full Course Chapters",
          "description": "code io - Tamil — Official chapter at 10:09:46 (of 19:31:10)."
        },
        {
          "time": "14:12:48",
          "seconds": 51168,
          "title": "Full Course: TCP Flow Control & Sliding Window (Tamil)",
          "url": "https://www.youtube.com/watch?v=zD8wohsegTA&t=51168s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zD8wohsegTA?start=51168",
          "category": "5. code io 19.5h CN Full Course Chapters",
          "description": "code io - Tamil — Official chapter at 14:12:48 (of 19:31:10)."
        },
        {
          "time": "16:07:20",
          "seconds": 58040,
          "title": "Full Course: HTTP, HTTPS, SSL/TLS & Cookies (Tamil)",
          "url": "https://www.youtube.com/watch?v=zD8wohsegTA&t=58040s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zD8wohsegTA?start=58040",
          "category": "5. code io 19.5h CN Full Course Chapters",
          "description": "code io - Tamil — Official chapter at 16:07:20 (of 19:31:10)."
        }
      ]
    },
    playlists: [
      {
        "title": "Computer Networks Complete Lectures Playlist (English)",
        "url": "https://www.youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx",
        "channel": "Neso Academy",
        "language": "English",
        "videoCount": "Full Playlist Series",
        "description": "OSI model, TCP/IP suite, flow control, error detection, routing algorithms, and transport protocols."
      },
      {
        "title": "Computer Networks Full Course — 19h 31m (Tamil)",
        "url": "https://www.youtube.com/watch?v=zD8wohsegTA",
        "embedUrl": "https://www.youtube-nocookie.com/embed/zD8wohsegTA",
        "channel": "code io - Tamil",
        "language": "Tamil",
        "videoCount": "19h 31m Complete Syllabus",
        "description": "Full Tamil CN syllabus covering OSI, TCP/IP, ARP/RARP, CRC, IPv4/CIDR, ICMP, DVR, LSR, UDP, TCP, Congestion Control, HTTP, and DNS."
      }
    ],
    semester: "Semester 4",
    resources: [
      {
        title: "GeeksforGeeks Computer Networks Tutorial & Protocol Architecture",
        source: "GeeksforGeeks",
        url: "/resources/networks-architecture-gfg",
        materialId: "networks-architecture-gfg",
        description: "Detailed coverage of Physical, Data Link, Network, Transport, and Application layers.",
        category: "Computer Networks"
      },
      {
        title: "Socket Programming in Java & Python (TCP/UDP)",
        source: "GeeksforGeeks",
        url: "/resources/networks-sockets-gfg",
        materialId: "networks-sockets-gfg",
        description: "Client-server TCP/UDP communication using ServerSocket and DatagramPacket.",
        category: "Socket Programming"
      },
      {
        title: "Routing Algorithms: Distance Vector & Link State (Dijkstra)",
        source: "GeeksforGeeks",
        url: "/resources/networks-routing-gfg",
        materialId: "networks-routing-gfg",
        description: "Bellman-Ford and Dijkstra shortest path routing algorithm implementation in C/Python.",
        category: "Routing"
      },
      {
        title: "W3Schools Networking & Protocols Reference",
        source: "W3Schools",
        url: "/resources/networks-w3schools",
        materialId: "networks-w3schools",
        description: "IP addressing, subnets, ports, Wireshark packet anatomy, and HTTP/HTTPS handshakes.",
        category: "Network Fundamentals"
      }
    ]
  },

  {
    id: "ai-machine-learning",
    code: "AD8481",
    name: "Deep Learning Laboratory",
    shortTitle: "DLL",
    discipline: "Artificial Intelligence & Data Science",
    disciplineSlug: "aids",
    shortDesc: "Master deep learning architectures: XOR DNN, CNN digit/face recognition, RNN language modeling, LSTM emotion analysis, Seq2Seq POS tagging, Encoder-Decoder translation, and GAN image augmentation.",
    description: "Welcome to the Deep Learning Virtual Laboratory at VSB Engineering College. Master modern neural architectures: Deep Neural Networks (DNN), Convolutional Neural Networks (CNN) for computer vision, Recurrent Neural Networks (RNN) and LSTM for NLP sequence modeling, Sequence-to-Sequence models, and Generative Adversarial Networks (GANs).",
    institute: "VSB Engineering College, Karur",
    department: "Department of Artificial Intelligence & Data Science",
    difficulty: "Advanced",
    experimentsCount: 8,
    rating: 4.96,
    ratingsCount: 395,
    iconName: "BrainCircuit",
    tags: ["DNN XOR", "CNN Vision", "RNN & LSTM", "NLP Seq2Seq", "Translation", "GANs"],
    bannerGradient: "from-blue-700 via-indigo-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/alfdI7S6wCY",
    englishVideo: {
      "url": "https://www.youtube-nocookie.com/embed/alfdI7S6wCY",
      "title": "Deep Learning Complete English Lecture Suite (AD8481 — Foundations to GANs)",
      "description": "Comprehensive Deep Learning English curriculum covering MIT 6.S191 (2025), 3Blue1Brown Backpropagation & Transformers, freeCodeCamp TensorFlow 2.0 (6h 52m) & PyTorch (25h 37m), XOR DNN, MNIST CNN, Face Recognition CNN, Transfer Learning, RNN/LSTM sentiment analysis, POS tagging, Seq2Seq Machine Translation, Autoencoders/VAE, and DCGANs.",
      "duration": "20 Verified DL Modules",
      "channel": "MIT 6.S191, freeCodeCamp.org, 3Blue1Brown, codebasics, StatQuest, Aladdin Persson & More",
      "timestamps": [
        {
          "time": "MIT L1",
          "seconds": 0,
          "title": "MIT 6.S191 (2025): Introduction to Deep Learning",
          "url": "https://www.youtube.com/watch?v=alfdI7S6wCY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/alfdI7S6wCY",
          "category": "1. Deep Learning Foundations & Frameworks",
          "description": "Alexander Amini — MIT Introduction to Deep Learning (2025) | 6.S191 (1h 09m): Perceptrons, activations, dense layers, loss optimization, and modern DL overview."
        },
        {
          "time": "Backprop",
          "seconds": 0,
          "title": "Backpropagation, Intuitively (Deep Learning Ch. 3)",
          "url": "https://www.youtube.com/watch?v=Ilg3gGewQ5U",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Ilg3gGewQ5U",
          "category": "1. Deep Learning Foundations & Frameworks",
          "description": "3Blue1Brown — Backpropagation, intuitively | Deep Learning Chapter 3 (12m 47s): Visual intuition of chain-rule gradient flow across neural network layers."
        },
        {
          "time": "TF 2.0",
          "seconds": 0,
          "title": "TensorFlow 2.0 Complete Course (Keras & Python)",
          "url": "https://www.youtube.com/watch?v=tPYj3fFJGjk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/tPYj3fFJGjk",
          "category": "1. Deep Learning Foundations & Frameworks",
          "description": "freeCodeCamp.org — TensorFlow 2.0 Complete Course - Python Neural Networks for Beginners Tutorial (6h 52m): Full 6h 52m course: tensors, dense nets, CNNs, RNNs/NLP, and Q-learning."
        },
        {
          "time": "PyTorch",
          "seconds": 0,
          "title": "PyTorch for Deep Learning & Machine Learning (Full Course)",
          "url": "https://www.youtube.com/watch?v=V_xro1bcAuA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/V_xro1bcAuA",
          "category": "1. Deep Learning Foundations & Frameworks",
          "description": "freeCodeCamp.org — PyTorch for Deep Learning & Machine Learning – Full Course (25h 37m): Full 25h 37m course by Daniel Bourke: tensors, autograd, CV, and custom datasets."
        },
        {
          "time": "Exp 1",
          "seconds": 0,
          "title": "Exp 1: Solving XOR Problem Using TensorFlow DNN",
          "url": "https://www.youtube.com/watch?v=Be2yWiUq194",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Be2yWiUq194",
          "category": "2. DNN & Computer Vision (CNN)",
          "description": "PythonGuides — Build an XOR Neural Network Using TensorFlow (5m 17s): Building a non-linear multi-layer neural network in TensorFlow for XOR."
        },
        {
          "time": "CNN Core",
          "seconds": 0,
          "title": "CNN Explained: Convolution, Filters & Pooling",
          "url": "https://www.youtube.com/watch?v=zfiSAzpy9NM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zfiSAzpy9NM",
          "category": "2. DNN & Computer Vision (CNN)",
          "description": "codebasics — Simple explanation of convolutional neural network | Deep Learning Tutorial 23 (Tensorflow & Python) (23m 54s): Intuitive breakdown of convolutional layers, feature maps, and pooling."
        },
        {
          "time": "Exp 2",
          "seconds": 0,
          "title": "Exp 2: Character/Digit Recognition (MNIST) with CNN in Keras",
          "url": "https://www.youtube.com/watch?v=KMPHZrsAPfw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KMPHZrsAPfw",
          "category": "2. DNN & Computer Vision (CNN)",
          "description": "Idiot Developer — MNIST Classification using CNN in Keras TensorFlow | Deep Learning (15m 54s): End-to-end MNIST CNN training, dropout, and evaluation in TensorFlow/Keras."
        },
        {
          "time": "Exp 3",
          "seconds": 0,
          "title": "Exp 3: Face Recognition Using CNN, Keras & OpenCV",
          "url": "https://www.youtube.com/watch?v=lH01BgsIPuE",
          "embedUrl": "https://www.youtube-nocookie.com/embed/lH01BgsIPuE",
          "category": "2. DNN & Computer Vision (CNN)",
          "description": "KNOWLEDGE DOCTOR — Face Recognition Using Python, Keras, OpenCV & Tensorflow| Recognize Face in Real-time Video Streams (15m 17s): Training and running real-time face recognition with Keras/TensorFlow."
        },
        {
          "time": "Transfer",
          "seconds": 0,
          "title": "Transfer Learning with TensorFlow & Keras (MobileNetV2)",
          "url": "https://www.youtube.com/watch?v=LsdxvjLWkIY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/LsdxvjLWkIY",
          "category": "2. DNN & Computer Vision (CNN)",
          "description": "codebasics — Transfer Learning | Deep Learning Tutorial 27 (Tensorflow, Keras & Python) (25m 54s): Reusing pretrained CNN backbones and fine-tuning classification heads."
        },
        {
          "time": "TL PyTorch",
          "seconds": 0,
          "title": "Transfer Learning with PyTorch (ResNet-18)",
          "url": "https://www.youtube.com/watch?v=K0lWSB2QoIQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/K0lWSB2QoIQ",
          "category": "2. DNN & Computer Vision (CNN)",
          "description": "Patrick Loeber — PyTorch Tutorial 15 - Transfer Learning (14m 54s): Freezing weights and fine-tuning a pretrained ResNet-18 in PyTorch."
        },
        {
          "time": "Exp 4",
          "seconds": 0,
          "title": "Exp 4: MIT 6.S191 (2025) — RNNs, Transformers & Attention",
          "url": "https://www.youtube.com/watch?v=GvezxUdLrEk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/GvezxUdLrEk",
          "category": "3. Sequence Modeling & NLP (RNN/LSTM/Seq2Seq)",
          "description": "Alexander Amini — MIT 6.S191 (2025): Recurrent Neural Networks, Transformers, and Attention (1h 01m): Sequence modeling, language modeling, vanishing gradients, and attention."
        },
        {
          "time": "LSTM Core",
          "seconds": 0,
          "title": "LSTM Recurrent Neural Networks In-Depth Intuition",
          "url": "https://www.youtube.com/watch?v=rdkIOM78ZPk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/rdkIOM78ZPk",
          "category": "3. Sequence Modeling & NLP (RNN/LSTM/Seq2Seq)",
          "description": "Krish Naik — Tutorial 34- LSTM Recurrent Neural Network In Depth Intuition (23m 27s): Forget, input, and output gates solving long-range dependencies."
        },
        {
          "time": "Exp 5",
          "seconds": 0,
          "title": "Exp 5: Sentiment Analysis Using LSTM RNN (Colab/Python)",
          "url": "https://www.youtube.com/watch?v=kNwj0oIYBVU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/kNwj0oIYBVU",
          "category": "3. Sequence Modeling & NLP (RNN/LSTM/Seq2Seq)",
          "description": "Deepesh Mhatre — Lecture 11 (Part 2) : Sentiment Analysis using LSTM RNN on Google Colab in Python (36m 15s): Tokenization, embeddings, and binary sentiment classification with Keras LSTM."
        },
        {
          "time": "Exp 6",
          "seconds": 0,
          "title": "Exp 6: Parts-of-Speech / Sequence Tagging with LSTM",
          "url": "https://www.youtube.com/watch?v=3SK4gaTfoyI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/3SK4gaTfoyI",
          "category": "3. Sequence Modeling & NLP (RNN/LSTM/Seq2Seq)",
          "description": "Gradient Group — LSTM Speech Tagging with PyTorch (22m 04s): Token-level sequence labeling using PyTorch LSTM networks."
        },
        {
          "time": "Exp 7a",
          "seconds": 0,
          "title": "Exp 7a: Seq2Seq Encoder-Decoder Networks Clearly Explained",
          "url": "https://www.youtube.com/watch?v=L8HKweZIOmg",
          "embedUrl": "https://www.youtube-nocookie.com/embed/L8HKweZIOmg",
          "category": "3. Sequence Modeling & NLP (RNN/LSTM/Seq2Seq)",
          "description": "StatQuest with Josh Starmer — Sequence-to-Sequence (seq2seq) Encoder-Decoder Neural Networks, Clearly Explained!!! (16m 50s): Step-by-step StatQuest walkthrough of encoder-decoder translation models."
        },
        {
          "time": "Exp 7b",
          "seconds": 0,
          "title": "Exp 7b: Machine Translation Using PyTorch Seq2Seq",
          "url": "https://www.youtube.com/watch?v=EoGUlvhRYpk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/EoGUlvhRYpk",
          "category": "3. Sequence Modeling & NLP (RNN/LSTM/Seq2Seq)",
          "description": "Aladdin Persson — Pytorch Seq2Seq Tutorial for Machine Translation (50m 55s): Coding an encoder-decoder neural machine translation pipeline in PyTorch."
        },
        {
          "time": "Autoenc",
          "seconds": 0,
          "title": "Autoencoders: Creating & Training in PyTorch",
          "url": "https://www.youtube.com/watch?v=mh5XT_i0N1E",
          "embedUrl": "https://www.youtube-nocookie.com/embed/mh5XT_i0N1E",
          "category": "4. Autoencoders, Transformers & GANs",
          "description": "Luke Ditria — Creating and Training Autoencoders: Pytorch Deep Learning Tutorial (44m 51s): Latent bottleneck compression and transpose-convolution reconstruction."
        },
        {
          "time": "VAE",
          "seconds": 0,
          "title": "Variational Autoencoder (VAE) from Scratch",
          "url": "https://www.youtube.com/watch?v=VELQT1-hILo",
          "embedUrl": "https://www.youtube-nocookie.com/embed/VELQT1-hILo",
          "category": "4. Autoencoders, Transformers & GANs",
          "description": "Aladdin Persson — Variational Autoencoder from scratch in PyTorch (39m 33s): Probabilistic latent spaces, reparameterization trick, and KL divergence."
        },
        {
          "time": "Transform",
          "seconds": 0,
          "title": "Attention in Transformers, Step-by-Step (DL Ch. 6)",
          "url": "https://www.youtube.com/watch?v=eMlx5fFNoYc",
          "embedUrl": "https://www.youtube-nocookie.com/embed/eMlx5fFNoYc",
          "category": "4. Autoencoders, Transformers & GANs",
          "description": "3Blue1Brown — Attention in transformers, step-by-step | Deep Learning Chapter 6 (26m 09s): Visual Q/K/V self-attention mathematics by 3Blue1Brown."
        },
        {
          "time": "Exp 8",
          "seconds": 0,
          "title": "Exp 8: DCGAN Image Generation in TensorFlow",
          "url": "https://www.youtube.com/watch?v=eR5ZnFWekNQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/eR5ZnFWekNQ",
          "category": "4. Autoencoders, Transformers & GANs",
          "description": "Aladdin Persson — TensorFlow DCGAN Tutorial (19m 58s): Generator & Discriminator adversarial training for synthetic image augmentation."
        }
      ]
    },
    tamilVideo: {
      "url": "https://www.youtube-nocookie.com/embed/eSLT-WvTrj0",
      "title": "Deep Learning Complete Tamil Lecture Suite (AD8481)",
      "description": "Complete Tamil Deep Learning lecture suite featuring UNIQ Technologies, Sivanu Jan, Adi Explains, Data Science with Keerthi, AI with Akash, Murugan Tech World, BTree Systems, Aaivu, Codehunters Academy, and KaaShiv InfoTech.",
      "duration": "22 Verified Tamil DL Modules",
      "channel": "UNIQ Technologies, Adi Explains, Sivanu Jan, Data Science with Keerthi & More",
      "timestamps": [
        {
          "time": "TA 1",
          "seconds": 0,
          "title": "Deep Learning Basics Full Course (Tamil)",
          "url": "https://www.youtube.com/watch?v=eSLT-WvTrj0",
          "embedUrl": "https://www.youtube-nocookie.com/embed/eSLT-WvTrj0",
          "category": "1. Foundations & Frameworks (Tamil)",
          "description": "UNIQ Technologies — Deep Learning Basics You Should Known in 2025 | Deep Learning Tutorial for Beginners | in தமிழ் (1h 33m): 1h 33m Tamil introduction covering ANN, CNN, RNN, TensorFlow & Keras."
        },
        {
          "time": "TA 2",
          "seconds": 0,
          "title": "Deep Learning vs Machine Learning (Tamil)",
          "url": "https://www.youtube.com/watch?v=deMXkt-nuIs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/deMXkt-nuIs",
          "category": "1. Foundations & Frameworks (Tamil)",
          "description": "KaaShiv InfoTech — 🧠 Deep Learning VS 🤖 Machine Learning | Deep Learning Tutorial for Beginners in Tamil #deeplearning (6m 22s): When and why deep neural networks outperform classical ML."
        },
        {
          "time": "TA 3",
          "seconds": 0,
          "title": "Artificial Neural Network (ANN) Basics (Tamil)",
          "url": "https://www.youtube.com/watch?v=TdwZ9IDPpvs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/TdwZ9IDPpvs",
          "category": "1. Foundations & Frameworks (Tamil)",
          "description": "Sivanu Jan — Artificial Neural Network in Tamil | Neural Network Tamil #2 (5m 58s): Perceptrons, weights, bias, and hidden-layer forward pass."
        },
        {
          "time": "TA 4",
          "seconds": 0,
          "title": "Backpropagation & Training Neural Networks (Tamil)",
          "url": "https://www.youtube.com/watch?v=9m-nb31oBhg",
          "embedUrl": "https://www.youtube-nocookie.com/embed/9m-nb31oBhg",
          "category": "1. Foundations & Frameworks (Tamil)",
          "description": "Adi Explains — Backpropagation in Deep learning | Train a neural network | Deep learning for beginners | in Tamil (34m 05s): Loss functions, gradient descent, and backpropagation math."
        },
        {
          "time": "TA 5",
          "seconds": 0,
          "title": "Introduction to TensorFlow (Tamil)",
          "url": "https://www.youtube.com/watch?v=GExi5PDCjyg",
          "embedUrl": "https://www.youtube-nocookie.com/embed/GExi5PDCjyg",
          "category": "1. Foundations & Frameworks (Tamil)",
          "description": "Sivanu Jan — What is Tensorflow in Tamil | Deep Learning Tutorial Tamil (10m 10s): Tensors, graphs, and TensorFlow deep learning workflow."
        },
        {
          "time": "TA 6",
          "seconds": 0,
          "title": "Neural Network Code: TensorFlow + Keras + Python (Tamil)",
          "url": "https://www.youtube.com/watch?v=XiH1qcEr9bQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/XiH1qcEr9bQ",
          "category": "1. Foundations & Frameworks (Tamil)",
          "description": "SomethingTalk1 -  AI Meets Engineering Thinking — Neural Network Code in Tamil | TensorFlow + Keras + Python Explained | Discussion with Ashok (19m 43s): Hands-on Python coding of a neural network with Keras."
        },
        {
          "time": "TA 7",
          "seconds": 0,
          "title": "PyTorch Tutorial for Beginners (Tamil)",
          "url": "https://www.youtube.com/watch?v=CTl3Nr-9-Ko",
          "embedUrl": "https://www.youtube-nocookie.com/embed/CTl3Nr-9-Ko",
          "category": "1. Foundations & Frameworks (Tamil)",
          "description": "Sivanu Jan — Pytorch Tutorial for beginners Tamil | Pytorch Tutorial in Tamil #1 (15m 51s): Getting started with PyTorch tensors and autograd."
        },
        {
          "time": "TA 8",
          "seconds": 0,
          "title": "Types of Neural Networks: FNN, CNN & RNN (Tamil)",
          "url": "https://www.youtube.com/watch?v=g6KrVPLxOto",
          "embedUrl": "https://www.youtube-nocookie.com/embed/g6KrVPLxOto",
          "category": "2. CNN & Transfer Learning (Tamil)",
          "description": "Codehunters Academy — 🧠 Types of Neural Networks Explained in Tamil | FNN, CNN & RNN Made Simple (18m 39s): Architectural comparison across feedforward, convolutional, and recurrent nets."
        },
        {
          "time": "TA 9",
          "seconds": 0,
          "title": "CNN Explained: Convolution, Filters, Stride & Padding (Tamil)",
          "url": "https://www.youtube.com/watch?v=GM1Px6btcVU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/GM1Px6btcVU",
          "category": "2. CNN & Transfer Learning (Tamil)",
          "description": "Adi Explains — CNN Explained in Tamil | Learn Convolution, Filters, Stride & Padding | Deep Learning | Adi Explains (27m 31s): Step-by-step convolution arithmetic and pooling layers."
        },
        {
          "time": "TA 10",
          "seconds": 0,
          "title": "CNN Architecture — Anna Univ AD3501 (Tamil)",
          "url": "https://www.youtube.com/watch?v=wZeA60XmNfE",
          "embedUrl": "https://www.youtube-nocookie.com/embed/wZeA60XmNfE",
          "category": "2. CNN & Transfer Learning (Tamil)",
          "description": "Murugan Tech World — Convolutional Neural Network(CNN) in deep learning tamil||AD3501||AI&DS||Anna university. (9m 15s): Exam-aligned CNN walkthrough for AI&DS students."
        },
        {
          "time": "TA 11",
          "seconds": 0,
          "title": "Transfer Learning Explained (Tamil)",
          "url": "https://www.youtube.com/watch?v=utOegnU6xek",
          "embedUrl": "https://www.youtube-nocookie.com/embed/utOegnU6xek",
          "category": "2. CNN & Transfer Learning (Tamil)",
          "description": "Aaivu — Transfer Learning in Tamil | Machine Learning | Subendrarajah Shangavi (9m 38s): Reusing pretrained neural networks for downstream vision/NLP tasks."
        },
        {
          "time": "TA 12",
          "seconds": 0,
          "title": "Recurrent Neural Networks (RNN) Explained (Tamil)",
          "url": "https://www.youtube.com/watch?v=QJs4HDIY7P0",
          "embedUrl": "https://www.youtube-nocookie.com/embed/QJs4HDIY7P0",
          "category": "3. RNN, LSTM & Seq2Seq NLP (Tamil)",
          "description": "Adi Explains — RNN in Tamil | Recurrent Neural Networks Explained | Deep Learning Tamil Tutorial (27m 50s): Hidden states, sequence recurrence, and language modeling."
        },
        {
          "time": "TA 13",
          "seconds": 0,
          "title": "LSTM Networks Explained (Tamil)",
          "url": "https://www.youtube.com/watch?v=0jUfBUEFCjU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/0jUfBUEFCjU",
          "category": "3. RNN, LSTM & Seq2Seq NLP (Tamil)",
          "description": "Adi Explains — What is LSTM? | LSTM Explained in Tamil | Deep Learning Tamil Tutorial for Beginners | Adi Explains (12m 55s): Cell state and forget/input/output gates in Tamil."
        },
        {
          "time": "TA 14",
          "seconds": 0,
          "title": "LSTM Deep Dive — Part 1 (Tamil)",
          "url": "https://www.youtube.com/watch?v=LJW4YWFSyRI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/LJW4YWFSyRI",
          "category": "3. RNN, LSTM & Seq2Seq NLP (Tamil)",
          "description": "Chill and Grow — Deep Learning in Tamil | LSTM 1 | Deep Learning for Beginners | Part 12 (8m 34s): Additional Tamil intuition on long short-term memory cells."
        },
        {
          "time": "TA 15",
          "seconds": 0,
          "title": "Encoder-Decoder (Seq2Seq) Explained (Tamil)",
          "url": "https://www.youtube.com/watch?v=SM_wuF53TCI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/SM_wuF53TCI",
          "category": "3. RNN, LSTM & Seq2Seq NLP (Tamil)",
          "description": "Data Science with Keerthi — Encoder Decoder (Seq2Seq) Explained Tamil | Deep Learning | NLP Tutorial #neuralnetworks #aiintamil (23m 15s): Context vectors and sequence-to-sequence translation architecture."
        },
        {
          "time": "TA 16",
          "seconds": 0,
          "title": "Attention Mechanism — Theory, Math & Intuition (Tamil)",
          "url": "https://www.youtube.com/watch?v=gr5rcgAMe2Y",
          "embedUrl": "https://www.youtube-nocookie.com/embed/gr5rcgAMe2Y",
          "category": "4. Autoencoders, Transformers & GANs (Tamil)",
          "description": "Data Science with Keerthi — Attention Mechanism | Complete Theory + Mathematics + Intuition | Tamil #deeplearning #aiintamil (19m 13s): Why attention fixes the Seq2Seq bottleneck, with full equations."
        },
        {
          "time": "TA 17",
          "seconds": 0,
          "title": "Autoencoders Explained (Tamil)",
          "url": "https://www.youtube.com/watch?v=m_FiMEg5coE",
          "embedUrl": "https://www.youtube-nocookie.com/embed/m_FiMEg5coE",
          "category": "4. Autoencoders, Transformers & GANs (Tamil)",
          "description": "Adi Explains — Autoencoders Explained in Tamil | Machine Learning & Deep Learning Concepts | Adi Explains (20m 25s): Vanilla, sparse, denoising, and variational autoencoders."
        },
        {
          "time": "TA 18",
          "seconds": 0,
          "title": "Autoencoder Project: Image Compression (Tamil)",
          "url": "https://www.youtube.com/watch?v=MHAZixwf1so",
          "embedUrl": "https://www.youtube-nocookie.com/embed/MHAZixwf1so",
          "category": "4. Autoencoders, Transformers & GANs (Tamil)",
          "description": "Adi Explains — Image Compression Project in Tamil | Autoencoder |  Deep Learning Tutorial in Tamil | Adi Explains (17m 57s): Hands-on autoencoder compression project walkthrough."
        },
        {
          "time": "TA 19",
          "seconds": 0,
          "title": "Complete Transformer Architecture Tutorial (Tamil)",
          "url": "https://www.youtube.com/watch?v=t7AsJJ-yff0",
          "embedUrl": "https://www.youtube-nocookie.com/embed/t7AsJJ-yff0",
          "category": "4. Autoencoders, Transformers & GANs (Tamil)",
          "description": "AI with Akash — 🔥 Complete Transformer Tutorial | Explained in Tamil | Basics to Advanced | ChatGPT | Claude | GenAI (3h 15m): 3h 15m Tamil masterclass: self-attention, QKV, GPT, MoE, and LLMs."
        },
        {
          "time": "TA 20",
          "seconds": 0,
          "title": "GPT Decoder-Only Transformer from Scratch (Tamil)",
          "url": "https://www.youtube.com/watch?v=k9X59y_D4Zk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/k9X59y_D4Zk",
          "category": "4. Autoencoders, Transformers & GANs (Tamil)",
          "description": "Data Science with Keerthi — GPT Architecture from Scratch | Decoder-Only Transformer,  Masked Attention in Tamil #beginners (28m 49s): Causal masked attention and decoder blocks explained in Tamil."
        },
        {
          "time": "TA 21",
          "seconds": 0,
          "title": "Generative Adversarial Networks (GAN) Explained (Tamil)",
          "url": "https://www.youtube.com/watch?v=3Goc7AV3bFI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/3Goc7AV3bFI",
          "category": "4. Autoencoders, Transformers & GANs (Tamil)",
          "description": "BTree Systems — Generative Adversarial Networks In Tamil | GAN Explained In Tamil (12m 44s): Generator vs Discriminator minimax game and synthetic image generation."
        },
        {
          "time": "TA 22",
          "seconds": 0,
          "title": "GAN — Anna Univ AD3501 Unit 5 (Tamil)",
          "url": "https://www.youtube.com/watch?v=7WhgDiZLLZ8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/7WhgDiZLLZ8",
          "category": "4. Autoencoders, Transformers & GANs (Tamil)",
          "description": "Murugan Tech World — Generative Adversarial Network (GAN) in deep learning tamil||AD3501||Unit-5||AI&DS||Anna university. (8m 37s): Curriculum-aligned GAN deep learning lecture in Tamil."
        }
      ]
    },
    playlists: [
      {
        "title": "Neural Networks & Deep Learning Series (English)",
        "url": "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
        "channel": "3Blue1Brown",
        "language": "English",
        "videoCount": "Visual DL Series",
        "description": "Intuitive mathematical visualizations of neural networks, gradient descent, backpropagation, and Transformer attention."
      },
      {
        "title": "Deep Learning with TensorFlow 2.0, Keras & Python (English)",
        "url": "https://www.youtube.com/playlist?list=PLeo1K3hjS3uu7CxAacxVndI4bE_o3BDtO",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLeo1K3hjS3uu7CxAacxVndI4bE_o3BDtO",
        "channel": "codebasics",
        "language": "English",
        "videoCount": "Full Playlist Series",
        "description": "Hands-on TensorFlow 2.0 & Keras series covering ANNs, CNNs, Transfer Learning, RNNs, and NLP."
      },
      {
        "title": "Deep Learning Basics Full Course (Tamil)",
        "url": "https://www.youtube.com/watch?v=eSLT-WvTrj0",
        "embedUrl": "https://www.youtube-nocookie.com/embed/eSLT-WvTrj0",
        "channel": "UNIQ Technologies",
        "language": "Tamil",
        "videoCount": "1h 33m Complete Intro",
        "description": "Comprehensive Tamil deep learning course covering ANN, CNN, RNN, TensorFlow, and Keras."
      }
    ],
    semester: "Semester 4",
    resources: [
      {
        title: "Machine Learning Foundations, Find-S & Candidate Elimination",
        source: "GeeksforGeeks",
        url: "/resources/ml-foundations-gfg",
        materialId: "ml-foundations-gfg",
        description: "Supervised and unsupervised learning, mathematical formulations, and Python implementations.",
        category: "Machine Learning"
      },
      {
        title: "Decision Tree & ID3 Algorithm Implementation with Entropy",
        source: "GeeksforGeeks",
        url: "/resources/ml-decision-trees-gfg",
        materialId: "ml-decision-trees-gfg",
        description: "Shannon entropy, Information Gain, and decision boundary visualization.",
        category: "Decision Trees"
      },
      {
        title: "Backpropagation in Neural Networks Explained with Math",
        source: "GeeksforGeeks",
        url: "/resources/ml-neural-networks-gfg",
        materialId: "ml-neural-networks-gfg",
        description: "Chain rule gradient derivations, forward pass activations, and weight updates.",
        category: "Neural Networks"
      },
      {
        title: "W3Schools Machine Learning & Python SciKit-Learn Suite",
        source: "W3Schools",
        url: "/resources/ml-w3schools",
        materialId: "ml-w3schools",
        description: "Train/test split, confusion matrix, AUC-ROC evaluation, and k-Means clustering.",
        category: "Interactive ML"
      }
    ]
  },

  {
    id: "operating-systems",
    code: "CS3461",
    name: "Operating Systems Laboratory",
    shortTitle: "OSL",
    discipline: "Artificial Intelligence & Data Science",
    disciplineSlug: "aids",
    shortDesc: "Simulate UNIX commands, fork/exec/exit process calls, CPU scheduling (FCFS/SJF/RR), semaphores, Banker's deadlock avoidance, paging, and disk scheduling.",
    description: "Interactive virtual laboratory simulating UNIX POSIX system calls, CPU scheduling policies (FCFS, SJF, Priority, Round Robin), Inter-Process Communication with pipes/shared memory, synchronization semaphores, Banker's Algorithm safety vectors, page replacement algorithms, and disk head scheduling.",
    institute: "VSB Engineering College, Karur",
    department: "Department of Artificial Intelligence & Data Science",
    difficulty: "Intermediate",
    experimentsCount: 15,
    rating: 4.93,
    ratingsCount: 362,
    iconName: "Cpu",
    tags: ["CPU Scheduling", "System Calls", "Semaphores", "Banker's Algorithm", "Paging", "Disk Scheduling"],
    bannerGradient: "from-cyan-700 via-blue-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/yK1uBHPdp30",
    englishVideo: {
      "url": "https://www.youtube-nocookie.com/embed/yK1uBHPdp30",
      "title": "Operating Systems Complete English Lecture Suite (CS3461 — 15 Experiments)",
      "description": "Comprehensive English Operating Systems laboratory suite combining freeCodeCamp.org's 24h 51m full course with MIT 6.004, Neso Academy, Jacob Sorber, CodeVault, Computerphile, David Bombal, Sudhakar Atchala, Education 4u, CodeLucky, and Jenny's Lectures.",
      "duration": "34 Verified Chapters (incl. 24h 51m full course)",
      "channel": "freeCodeCamp.org, Neso Academy, Jacob Sorber, MIT & More",
      "timestamps": [
        {
          "time": "0:00:00",
          "seconds": 0,
          "title": "Course Overview: Operating Systems Fundamentals (Full Course)",
          "url": "https://www.youtube.com/watch?v=yK1uBHPdp30",
          "embedUrl": "https://www.youtube-nocookie.com/embed/yK1uBHPdp30",
          "category": "1. OS Foundations & Linux Setup",
          "description": "freeCodeCamp.org — Operating Systems Course for Beginners (24h 51m): Welcome and roadmap covering processes, CPU scheduling, synchronization, deadlocks, memory, and file systems."
        },
        {
          "time": "Foundations",
          "seconds": 0,
          "title": "Introduction to Operating Systems Architecture",
          "url": "https://www.youtube.com/watch?v=vBURTt97EkA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/vBURTt97EkA",
          "category": "1. OS Foundations & Linux Setup",
          "description": "Neso Academy — Introduction to Operating Systems (16m 45s): OS goals, kernel mode vs user mode, and system architecture."
        },
        {
          "time": "MIT L19",
          "seconds": 0,
          "title": "MIT 6.004 L19: Operating Systems & Virtualization",
          "url": "https://www.youtube.com/watch?v=Dj2hN_pFA8w",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Dj2hN_pFA8w",
          "category": "1. OS Foundations & Linux Setup",
          "description": "Silvina Hanono Wachman — MIT 6.004 L19: Operating Systems (50m 27s): MIT university lecture on processes, traps, and OS abstractions."
        },
        {
          "time": "Exp 1",
          "seconds": 0,
          "title": "Exp 1: Dual Boot Windows & Ubuntu Linux (UEFI/GPT)",
          "url": "https://www.youtube.com/watch?v=UTqDuWHbZkw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/UTqDuWHbZkw",
          "category": "1. OS Foundations & Linux Setup",
          "description": "David Bombal — Dual Boot Windows and Ubuntu Linux in 10 Minutes (2026) (16m 17s): Creating bootable USB, disk partitioning, and GRUB2 UEFI dual-boot setup."
        },
        {
          "time": "Exp 2",
          "seconds": 0,
          "title": "Exp 2: UNIX Commands & Bash Shell Scripting",
          "url": "https://www.youtube.com/watch?v=tK9Oc6AEnR4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/tK9Oc6AEnR4",
          "category": "1. OS Foundations & Linux Setup",
          "description": "freeCodeCamp.org — Bash Scripting Tutorial for Beginners (47m 57s): Variables, conditionals, loops, piping, redirection, and POSIX shell automation."
        },
        {
          "time": "Exp 3",
          "seconds": 0,
          "title": "Exp 3: Process System Calls — fork() & exec()",
          "url": "https://www.youtube.com/watch?v=IFEFVXvjiHY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/IFEFVXvjiHY",
          "category": "2. Processes, Scheduling & IPC",
          "description": "Neso Academy — fork() and exec() System Calls (20m 34s): Process creation, address-space replacement, and execution trees."
        },
        {
          "time": "Exp 3b",
          "seconds": 0,
          "title": "Exp 3b: Creating New Processes with fork() in C",
          "url": "https://www.youtube.com/watch?v=ss1-REMJ9GA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/ss1-REMJ9GA",
          "category": "2. Processes, Scheduling & IPC",
          "description": "Jacob Sorber — Creating new processes with fork()! (6m 21s): Hands-on C demo of parent/child PID branching with fork()."
        },
        {
          "time": "Exp 3c",
          "seconds": 0,
          "title": "Exp 3c: wait() System Call Program in C",
          "url": "https://www.youtube.com/watch?v=eSoOghJZm-c",
          "embedUrl": "https://www.youtube-nocookie.com/embed/eSoOghJZm-c",
          "category": "2. Processes, Scheduling & IPC",
          "description": "DexTutor — wait System Call Program in C (12m 41s): Synchronizing parent waiting and reaping child exit status in C."
        },
        {
          "time": "Exp 3d",
          "seconds": 0,
          "title": "Exp 3d: Avoiding Zombie Processes with wait()",
          "url": "https://www.youtube.com/watch?v=_5SCtRNnf9U",
          "embedUrl": "https://www.youtube-nocookie.com/embed/_5SCtRNnf9U",
          "category": "2. Processes, Scheduling & IPC",
          "description": "Jacob Sorber — How to keep your child from becoming a zombie process (C example)? (10m 45s): Preventing zombie processes in C using wait()/waitpid()."
        },
        {
          "time": "Exp 4a",
          "seconds": 0,
          "title": "Exp 4a: CPU Scheduling — First-Come First-Served (FCFS)",
          "url": "https://www.youtube.com/watch?v=7DoP1L9nAAs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/7DoP1L9nAAs",
          "category": "2. Processes, Scheduling & IPC",
          "description": "Neso Academy — Scheduling Algorithms - First Come First Served (FCFS) (17m 00s): Gantt charts, waiting time, turnaround time, and convoy effect."
        },
        {
          "time": "Exp 4b",
          "seconds": 0,
          "title": "Exp 4b: CPU Scheduling — Shortest Job First (SJF)",
          "url": "https://www.youtube.com/watch?v=t0g9b3SJECg",
          "embedUrl": "https://www.youtube-nocookie.com/embed/t0g9b3SJECg",
          "category": "2. Processes, Scheduling & IPC",
          "description": "Neso Academy — Scheduling Algorithms - Shortest Job First (SJF) (28m 47s): Non-preemptive SJF and preemptive SRTF with worked examples."
        },
        {
          "time": "Exp 4c",
          "seconds": 0,
          "title": "Exp 4c: CPU Scheduling — Priority Scheduling",
          "url": "https://www.youtube.com/watch?v=yKD3pcFvGmY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/yKD3pcFvGmY",
          "category": "2. Processes, Scheduling & IPC",
          "description": "Neso Academy — Scheduling Algorithms - Priority Scheduling (17m 11s): Priority queues, starvation, and aging solutions."
        },
        {
          "time": "Exp 4d",
          "seconds": 0,
          "title": "Exp 4d: CPU Scheduling — Round Robin (RR)",
          "url": "https://www.youtube.com/watch?v=YzBBJYfwdi8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/YzBBJYfwdi8",
          "category": "2. Processes, Scheduling & IPC",
          "description": "Neso Academy — Scheduling Algorithms - Round Robin Scheduling (15m 16s): Time-quantum preemption, ready queue cycling, and fairness."
        },
        {
          "time": "Exp 5a",
          "seconds": 0,
          "title": "Exp 5a: IPC — Pipes & Named Pipes (FIFOs)",
          "url": "https://www.youtube.com/watch?v=dhFkwGRSVGk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/dhFkwGRSVGk",
          "category": "2. Processes, Scheduling & IPC",
          "description": "Jacob Sorber — Using Pipes and Named Pipes to get your programs working together. (4m 06s): Anonymous and named pipes for inter-process data streams in C."
        },
        {
          "time": "Exp 5b",
          "seconds": 0,
          "title": "Exp 5b: IPC — Shared Memory with mmap in C",
          "url": "https://www.youtube.com/watch?v=rPV6b8BUwxM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/rPV6b8BUwxM",
          "category": "2. Processes, Scheduling & IPC",
          "description": "Jacob Sorber — Simple Shared Memory in C (mmap) (2m 17s): Mapping shared memory segments across processes in Linux."
        },
        {
          "time": "Exp 6a",
          "seconds": 0,
          "title": "Exp 6a: Semaphores Explained with C Example",
          "url": "https://www.youtube.com/watch?v=ukM_zzrIeXs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/ukM_zzrIeXs",
          "category": "3. Synchronization, Deadlocks & Threads",
          "description": "Jacob Sorber — What is a semaphore? How do they work? (Example in C) (13m 26s): Atomic wait/post operations and counting semaphores in POSIX C."
        },
        {
          "time": "Exp 6b",
          "seconds": 0,
          "title": "Exp 6b: Producer-Consumer Problem using Semaphores",
          "url": "https://www.youtube.com/watch?v=r2Hec8YBfXA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/r2Hec8YBfXA",
          "category": "3. Synchronization, Deadlocks & Threads",
          "description": "CppNuts — Producer Consumer using Semaphore In C++ (6m 15s): Bounded-buffer synchronization using semaphore signaling."
        },
        {
          "time": "Exp 7",
          "seconds": 0,
          "title": "Exp 7: Banker's Algorithm for Deadlock Avoidance",
          "url": "https://www.youtube.com/watch?v=T0FXvTHcYi4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/T0FXvTHcYi4",
          "category": "3. Synchronization, Deadlocks & Threads",
          "description": "Computer Science — Banker's Algorithm explained (10m 02s): Allocation, Max, Need matrices and safe sequence verification."
        },
        {
          "time": "Exp 8",
          "seconds": 0,
          "title": "Exp 8: Deadlock Detection Algorithm (Multiple Instances)",
          "url": "https://www.youtube.com/watch?v=13qiXk63MaM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/13qiXk63MaM",
          "category": "3. Synchronization, Deadlocks & Threads",
          "description": "Sudhakar Atchala — Deadlock Detection part 2 |   multiple instances of each resource type | Banker's algorithm (12m 38s): Detecting deadlocked processes with Allocation/Request matrices."
        },
        {
          "time": "Exp 9a",
          "seconds": 0,
          "title": "Exp 9a: POSIX Threads & Mutex Locks (pthread_mutex)",
          "url": "https://www.youtube.com/watch?v=oq29KUy29iQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/oq29KUy29iQ",
          "category": "3. Synchronization, Deadlocks & Threads",
          "description": "CodeVault — What is a mutex in C? (pthread_mutex) (9m 18s): Preventing race conditions in multi-threaded C programs using mutex locks."
        },
        {
          "time": "Exp 9b",
          "seconds": 0,
          "title": "Exp 9b: Thread Safety, Speed & Lock Contention",
          "url": "https://www.youtube.com/watch?v=9axu8CUvOKY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/9axu8CUvOKY",
          "category": "3. Synchronization, Deadlocks & Threads",
          "description": "Jacob Sorber — Safety and Speed Issues with Threads. (pthreads, mutex, locks) (9m 12s): Performance and correctness trade-offs with pthreads and mutexes."
        },
        {
          "time": "Exp 10",
          "seconds": 0,
          "title": "Exp 10: Virtual Memory & Paging Fundamentals",
          "url": "https://www.youtube.com/watch?v=5lFnKYCZT5o",
          "embedUrl": "https://www.youtube-nocookie.com/embed/5lFnKYCZT5o",
          "category": "4. Memory, Files & Disk Management",
          "description": "Computerphile — What's Virtual Memory? - Computerphile (22m 40s): Logical-to-physical address translation, pages, frames, and page tables."
        },
        {
          "time": "Exp 10b",
          "seconds": 0,
          "title": "Exp 10b: Page Table Structure & Mapping",
          "url": "https://www.youtube.com/watch?v=hEIAva8ARQM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/hEIAva8ARQM",
          "category": "4. Memory, Files & Disk Management",
          "description": "Darshan University — 5.09 - Page Table Structure (6m 29s): Hierarchical/multi-level page tables and valid/dirty bits."
        },
        {
          "time": "Exp 11",
          "seconds": 0,
          "title": "Exp 11: Contiguous Memory Allocation (First, Best, Worst Fit)",
          "url": "https://www.youtube.com/watch?v=IMV_0-uDiQI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/IMV_0-uDiQI",
          "category": "4. Memory, Files & Disk Management",
          "description": "CodeLucky — Memory Allocation Strategies: First Fit, Best Fit, Worst Fit Explained! (5m 58s): Partition allocation strategies and external fragmentation."
        },
        {
          "time": "Exp 12",
          "seconds": 0,
          "title": "Exp 12: Page Replacement — FIFO, LRU & Optimal",
          "url": "https://www.youtube.com/watch?v=DXU7SqsYDvg",
          "embedUrl": "https://www.youtube-nocookie.com/embed/DXU7SqsYDvg",
          "category": "4. Memory, Files & Disk Management",
          "description": "Jenny's Lectures CS IT — Lec29 Page Replacement Algorithms | LRU and optimal | Operating Systems (16m 18s): Worked numerical examples comparing page faults across LRU and Optimal."
        },
        {
          "time": "Exp 13",
          "seconds": 0,
          "title": "Exp 13: Directory Structures (Single, Two-Level, Tree)",
          "url": "https://www.youtube.com/watch?v=DKzSGo9b28Q",
          "embedUrl": "https://www.youtube-nocookie.com/embed/DKzSGo9b28Q",
          "category": "4. Memory, Files & Disk Management",
          "description": "OnlineTeacher — Operating System : Directory Structure, single level, two level , tree structured (7m 22s): File namespace organization: flat, two-level, and hierarchical tree directories."
        },
        {
          "time": "Exp 14",
          "seconds": 0,
          "title": "Exp 14: File Allocation — Contiguous, Linked & Indexed",
          "url": "https://www.youtube.com/watch?v=K-BAelpzNC8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/K-BAelpzNC8",
          "category": "4. Memory, Files & Disk Management",
          "description": "CodeLucky — File Allocation Methods: Contiguous, Linked & Indexed Explained! (7m 55s): Comparing disk block allocation methods and inode index tables."
        },
        {
          "time": "Exp 15",
          "seconds": 0,
          "title": "Exp 15: Disk Scheduling — FCFS, SSTF, SCAN, C-SCAN & LOOK",
          "url": "https://www.youtube.com/watch?v=xnDXeSEeac4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/xnDXeSEeac4",
          "category": "4. Memory, Files & Disk Management",
          "description": "Sudhakar Atchala — Disk Scheduling Algorithms One-Shot | FCFS, SSTF, SCAN, C-SCAN, LOOK & C-LOOK with Examples | OS (24m 16s): One-shot worked examples computing total seek head movement."
        },
        {
          "time": "1:28:56",
          "seconds": 5336,
          "title": "Full Course: Process Management",
          "url": "https://www.youtube.com/watch?v=yK1uBHPdp30&t=5336s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/yK1uBHPdp30?start=5336",
          "category": "5. freeCodeCamp 25h OS Full Course Chapters",
          "description": "freeCodeCamp.org (Kshitij Sharma) — Official chapter at 1:28:56."
        },
        {
          "time": "2:47:34",
          "seconds": 10054,
          "title": "Full Course: CPU Scheduling",
          "url": "https://www.youtube.com/watch?v=yK1uBHPdp30&t=10054s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/yK1uBHPdp30?start=10054",
          "category": "5. freeCodeCamp 25h OS Full Course Chapters",
          "description": "freeCodeCamp.org (Kshitij Sharma) — Official chapter at 2:47:34."
        },
        {
          "time": "6:12:23",
          "seconds": 22343,
          "title": "Full Course: Process Synchronization",
          "url": "https://www.youtube.com/watch?v=yK1uBHPdp30&t=22343s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/yK1uBHPdp30?start=22343",
          "category": "5. freeCodeCamp 25h OS Full Course Chapters",
          "description": "freeCodeCamp.org (Kshitij Sharma) — Official chapter at 6:12:23."
        },
        {
          "time": "12:32:14",
          "seconds": 45134,
          "title": "Full Course: Deadlock",
          "url": "https://www.youtube.com/watch?v=yK1uBHPdp30&t=45134s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/yK1uBHPdp30?start=45134",
          "category": "5. freeCodeCamp 25h OS Full Course Chapters",
          "description": "freeCodeCamp.org (Kshitij Sharma) — Official chapter at 12:32:14."
        },
        {
          "time": "14:20:29",
          "seconds": 51629,
          "title": "Full Course: Memory Management",
          "url": "https://www.youtube.com/watch?v=yK1uBHPdp30&t=51629s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/yK1uBHPdp30?start=51629",
          "category": "5. freeCodeCamp 25h OS Full Course Chapters",
          "description": "freeCodeCamp.org (Kshitij Sharma) — Official chapter at 14:20:29."
        },
        {
          "time": "21:20:28",
          "seconds": 76828,
          "title": "Full Course: File Management",
          "url": "https://www.youtube.com/watch?v=yK1uBHPdp30&t=76828s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/yK1uBHPdp30?start=76828",
          "category": "5. freeCodeCamp 25h OS Full Course Chapters",
          "description": "freeCodeCamp.org (Kshitij Sharma) — Official chapter at 21:20:28."
        }
      ]
    },
    tamilVideo: {
      "url": "https://www.youtube-nocookie.com/embed/4X9wUKunoYA",
      "title": "Operating Systems Complete Tamil Lecture Suite (CS3461)",
      "description": "Complete Tamil Operating Systems modules covering dual-boot Ubuntu installation, Linux shell scripting, fork/exec/wait system calls, CPU scheduling (FCFS, SJF, RR), IPC, Semaphores & Producer-Consumer, Banker's deadlock avoidance, Deadlock Detection & RAG, Multithreading, Memory Allocation (First/Best/Worst Fit), Page Replacement (FIFO/LRU/Optimal), Directories, File Allocation, and Disk Scheduling (FCFS/SSTF/SCAN/C-SCAN/LOOK).",
      "duration": "25 Verified Tamil Modules",
      "channel": "4G Silver Academy தமிழ், CSTheoryTamil, BECAUSE, Murugan Tech World & More",
      "timestamps": [
        {
          "time": "TA 1",
          "seconds": 0,
          "title": "OS Structure & Fundamentals (Tamil)",
          "url": "https://www.youtube.com/watch?v=bZyszKmgz2c",
          "embedUrl": "https://www.youtube-nocookie.com/embed/bZyszKmgz2c",
          "category": "1. OS Foundations & Shell (Tamil)",
          "description": "4G Silver Academy தமிழ் — Structure of Operating Systems in Tamil | CS3451 in Tamil Introduction to Operating Systems in Tamil (7m 33s): Operating system structures aligned to Anna University CS3451."
        },
        {
          "time": "TA 2",
          "seconds": 0,
          "title": "Exp 1: Dual Boot Windows & Ubuntu Linux (Tamil)",
          "url": "https://www.youtube.com/watch?v=XZqC7x23EGI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/XZqC7x23EGI",
          "category": "1. OS Foundations & Shell (Tamil)",
          "description": "A2D Channel — ஒரே PC-ல் இரண்டு OS போடுவது எப்படி? | Windows and Linux Ubuntu in Single PC | A2D Basics (14m 00s): Installing Windows and Ubuntu Linux on a single PC with disk partitioning."
        },
        {
          "time": "TA 3",
          "seconds": 0,
          "title": "Exp 2: Linux Shell Scripting Fundamentals (Tamil)",
          "url": "https://www.youtube.com/watch?v=QMginnlriKU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/QMginnlriKU",
          "category": "1. OS Foundations & Shell (Tamil)",
          "description": "Learn With Mithran — Introduction to Shell Scripting in Tamil | Linux Part 3 | Feat. Greens Technologies (53m 26s): UNIX shell scripting basics, variables, and Linux commands."
        },
        {
          "time": "TA 4",
          "seconds": 0,
          "title": "System Calls Overview (Tamil)",
          "url": "https://www.youtube.com/watch?v=5ZB70YKVA2M",
          "embedUrl": "https://www.youtube-nocookie.com/embed/5ZB70YKVA2M",
          "category": "1. OS Foundations & Shell (Tamil)",
          "description": "Last Bench listener — System Call in Operating System | Lecture - 3 in Tamil (16m 14s): User mode vs kernel mode system call interfaces."
        },
        {
          "time": "TA 5",
          "seconds": 0,
          "title": "Exp 3: Process System Calls — fork, exec, getpid, wait, exit (OS Lab)",
          "url": "https://www.youtube.com/watch?v=-2HxuuJe8ug",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-2HxuuJe8ug",
          "category": "2. Processes, Scheduling & IPC (Tamil)",
          "description": "Cyber CodeX — EX NO:3-Process Management using System Calls | Fork, Exec,Getpid,Exit, Wait,Close | AL3452 - OS Lab (9m 54s): Complete Anna University OS Lab Ex 3 walkthrough (AL3452)."
        },
        {
          "time": "TA 6",
          "seconds": 0,
          "title": "Exp 3b: exec() System Call OS Lab Demo",
          "url": "https://www.youtube.com/watch?v=XitlEUm6YiY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/XitlEUm6YiY",
          "category": "2. Processes, Scheduling & IPC (Tamil)",
          "description": "Quick Through — exec system call  | os cs8461 | 4th sem of cse | operating system lab | QT (5m 05s): Focused OS Lab demo on the exec() family of system calls."
        },
        {
          "time": "TA 7",
          "seconds": 0,
          "title": "Exp 3c: Process Tree & fork() in C (Tamil)",
          "url": "https://www.youtube.com/watch?v=rJr-96NaPp0",
          "embedUrl": "https://www.youtube-nocookie.com/embed/rJr-96NaPp0",
          "category": "2. Processes, Scheduling & IPC (Tamil)",
          "description": "CODE WITH  - VITHU — Process Tree in C | Tamil | CWV | @codewithvithu (26m 41s): Building and tracing fork() process trees in C."
        },
        {
          "time": "TA 8",
          "seconds": 0,
          "title": "Operations on Processes (Tamil)",
          "url": "https://www.youtube.com/watch?v=62qyJy_sfkY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/62qyJy_sfkY",
          "category": "2. Processes, Scheduling & IPC (Tamil)",
          "description": "Learn ToDay — Operations on processes in operating system in tamil (30m 50s): Process creation, termination, and lifecycle transitions."
        },
        {
          "time": "TA 9",
          "seconds": 0,
          "title": "Exp 4: CPU Scheduling — FCFS, SJF & Round Robin (Tamil)",
          "url": "https://www.youtube.com/watch?v=4X9wUKunoYA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/4X9wUKunoYA",
          "category": "2. Processes, Scheduling & IPC (Tamil)",
          "description": "Murugan Tech World — FCFS, SJF & Round Robin CPU Scheduling Algorithms Explained Tamil |CS3451 CB3401 OS Operating System (9m 02s): Overview and comparison of FCFS, SJF, and Round Robin scheduling."
        },
        {
          "time": "TA 10",
          "seconds": 0,
          "title": "Exp 4a: FCFS CPU Scheduling Problem (Tamil)",
          "url": "https://www.youtube.com/watch?v=IiCBQqCep7M",
          "embedUrl": "https://www.youtube-nocookie.com/embed/IiCBQqCep7M",
          "category": "2. Processes, Scheduling & IPC (Tamil)",
          "description": "Murugan Tech World — FCFS in CPU scheduling in operating system tamil|| OS || Anna university reg-2025. (8m 08s): First-Come First-Served worked scheduling problem."
        },
        {
          "time": "TA 11",
          "seconds": 0,
          "title": "Exp 4b: Round Robin CPU Scheduling (Tamil)",
          "url": "https://www.youtube.com/watch?v=UjYDeoIRrlI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/UjYDeoIRrlI",
          "category": "2. Processes, Scheduling & IPC (Tamil)",
          "description": "Murugan Tech World — Round Robin in CPU scheduling in operating system tamil||CS25C11||Anna University regulation 2025. (8m 17s): Preemptive Round Robin time-quantum calculation."
        },
        {
          "time": "TA 12",
          "seconds": 0,
          "title": "Exp 4c: CPU Scheduling Solved Problems (Tamil)",
          "url": "https://www.youtube.com/watch?v=5dL33_KNack",
          "embedUrl": "https://www.youtube-nocookie.com/embed/5dL33_KNack",
          "category": "2. Processes, Scheduling & IPC (Tamil)",
          "description": "4G Silver Academy தமிழ் — CPU Scheduling Process Problem in Tamil | Introduction to Operating Systems in Tamil CS3451 Unit 2 (13m 07s): Waiting time and turnaround time problem walkthrough."
        },
        {
          "time": "TA 13",
          "seconds": 0,
          "title": "Exp 5: Inter-Process Communication (IPC) (Tamil)",
          "url": "https://www.youtube.com/watch?v=8j-pTIvGEIA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/8j-pTIvGEIA",
          "category": "2. Processes, Scheduling & IPC (Tamil)",
          "description": "BECAUSE — 2.5 Inter Process Communication in Tamil (25m 21s): Shared memory and message-passing IPC models in OS."
        },
        {
          "time": "TA 14",
          "seconds": 0,
          "title": "Exp 6a: Semaphores in Operating Systems (Tamil)",
          "url": "https://www.youtube.com/watch?v=qwLl8FWBioo",
          "embedUrl": "https://www.youtube-nocookie.com/embed/qwLl8FWBioo",
          "category": "3. Sync, Deadlocks & Threads (Tamil)",
          "description": "CSTheoryTamil — Semaphores in தமிழ் - operating system complete tutorial in தமிழ் (8m 16s): Wait/signal atomic operations and synchronization primitives."
        },
        {
          "time": "TA 15",
          "seconds": 0,
          "title": "Exp 6b: Producer-Consumer Problem (Tamil)",
          "url": "https://www.youtube.com/watch?v=zWGERyhAjHs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zWGERyhAjHs",
          "category": "3. Sync, Deadlocks & Threads (Tamil)",
          "description": "CSTheoryTamil — producer consumer problem in தமிழ்- operating system complete tutorial in தமிழ் (9m 35s): Bounded-buffer synchronization with semaphores."
        },
        {
          "time": "TA 16",
          "seconds": 0,
          "title": "Exp 7: Banker's Algorithm — Deadlock Avoidance (Tamil)",
          "url": "https://www.youtube.com/watch?v=RQnsMwZeOVU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/RQnsMwZeOVU",
          "category": "3. Sync, Deadlocks & Threads (Tamil)",
          "description": "4G Silver Academy தமிழ் — Banker's Algorithm in Tamil | Introduction to Operating System in Tamil | CS3451 in Tamil | Unit 2 (20m 28s): Need matrix, safety algorithm, and safe sequence calculation."
        },
        {
          "time": "TA 17",
          "seconds": 0,
          "title": "Exp 8a: Resource Allocation Graph (RAG) (Tamil)",
          "url": "https://www.youtube.com/watch?v=UoiHBH86RLs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/UoiHBH86RLs",
          "category": "3. Sync, Deadlocks & Threads (Tamil)",
          "description": "CSTheoryTamil — Resource Allocation Graph (RAG) in தமிழ் - operating system complete tutorial in தமிழ் (7m 30s): Modeling resource dependencies and detecting cycles in RAG."
        },
        {
          "time": "TA 18",
          "seconds": 0,
          "title": "Exp 8b: Deadlock Detection Algorithm (Tamil)",
          "url": "https://www.youtube.com/watch?v=4AJcyPGKs-s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/4AJcyPGKs-s",
          "category": "3. Sync, Deadlocks & Threads (Tamil)",
          "description": "BECAUSE — 2.21 Deadlock Detection in Tamil (15m 04s): Single- and multi-instance deadlock detection."
        },
        {
          "time": "TA 19",
          "seconds": 0,
          "title": "Exp 8c: Deadlock Detection Solved Problems (Tamil)",
          "url": "https://www.youtube.com/watch?v=ST1moJjOAmc",
          "embedUrl": "https://www.youtube-nocookie.com/embed/ST1moJjOAmc",
          "category": "3. Sync, Deadlocks & Threads (Tamil)",
          "description": "Terrace Out — Operating System | #29 | Deadlock Detection Problems | Tamil (7m 19s): Worked numerical problem for deadlock detection."
        },
        {
          "time": "TA 20",
          "seconds": 0,
          "title": "Exp 9: Multithreading in Operating Systems (Tamil)",
          "url": "https://www.youtube.com/watch?v=FLXeKf_f9MQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/FLXeKf_f9MQ",
          "category": "3. Sync, Deadlocks & Threads (Tamil)",
          "description": "BECAUSE — 2.6 Multithreading in Tamil (17m 22s): User/kernel threads, multithreading models, and concurrency."
        },
        {
          "time": "TA 21",
          "seconds": 0,
          "title": "Exp 11: First Fit, Best Fit, Worst Fit Memory Allocation (Tamil)",
          "url": "https://www.youtube.com/watch?v=Tnqi1cyARjs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Tnqi1cyARjs",
          "category": "4. Memory, Files & Disk (Tamil)",
          "description": "4G Silver Academy தமிழ் — First Fit, Best Fit, Worst Fit Algorithm in Tamil | Introduction to Operating System in Tamil Unit 3 (12m 42s): Dynamic contiguous memory allocation and fragmentation."
        },
        {
          "time": "TA 22",
          "seconds": 0,
          "title": "Exp 12: Page Replacement — FIFO, LRU, Optimal (Tamil)",
          "url": "https://www.youtube.com/watch?v=1YcPlLssNsQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/1YcPlLssNsQ",
          "category": "4. Memory, Files & Disk (Tamil)",
          "description": "4G Silver Academy தமிழ் — Page Replacement Algorithms in Tamil | FIFO, LRU, Optimal in Tamil Introduction to Operating Systems (10m 16s): Comparing page faults across FIFO, LRU, and Optimal."
        },
        {
          "time": "TA 23",
          "seconds": 0,
          "title": "Exp 13: Directory Structures in OS (Tamil)",
          "url": "https://www.youtube.com/watch?v=l2mVvkTnnng",
          "embedUrl": "https://www.youtube-nocookie.com/embed/l2mVvkTnnng",
          "category": "4. Memory, Files & Disk (Tamil)",
          "description": "4G Silver Academy தமிழ் — Directory in Tamil | Types of Directory in OS in Tamil | Introduction to Operating Systems in Tamil  (7m 15s): Single-level, two-level, tree-structured, and graph directories."
        },
        {
          "time": "TA 24",
          "seconds": 0,
          "title": "Exp 14: File Allocation Methods (Tamil)",
          "url": "https://www.youtube.com/watch?v=dVOPPtd7n3s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/dVOPPtd7n3s",
          "category": "4. Memory, Files & Disk (Tamil)",
          "description": "CSTheoryTamil — File allocation methods - os complete playlist in தமிழ் (7m 35s): Contiguous, linked, and indexed disk block allocation."
        },
        {
          "time": "TA 25",
          "seconds": 0,
          "title": "Exp 15: Disk Scheduling — FCFS, SSTF, SCAN, C-SCAN, LOOK (Tamil)",
          "url": "https://www.youtube.com/watch?v=MSyFZmxIqcQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/MSyFZmxIqcQ",
          "category": "4. Memory, Files & Disk (Tamil)",
          "description": "4G Silver Academy தமிழ் — Disk Scheduling in Tamil | FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK in Tamil | CS3451 in Tamil Unit 4 (15m 34s): Complete seek-distance calculations across all disk schedulers."
        }
      ]
    },
    playlists: [
      {
        "title": "Operating Systems Complete Course (English)",
        "url": "https://www.youtube.com/playlist?list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLBlnK6fEyqRiVhbXDGLXDk_OQAeuVcp2O",
        "channel": "Neso Academy",
        "language": "English",
        "videoCount": "Full Playlist Series",
        "description": "Structured English OS course covering processes, CPU scheduling, synchronization, deadlocks, memory management, paging, and file systems."
      },
      {
        "title": "Operating Systems Course for Beginners (24h 51m)",
        "url": "https://www.youtube.com/watch?v=yK1uBHPdp30",
        "embedUrl": "https://www.youtube-nocookie.com/embed/yK1uBHPdp30",
        "channel": "freeCodeCamp.org",
        "language": "English",
        "videoCount": "24h 51m Full Course",
        "description": "Comprehensive academic OS course by Kshitij Sharma covering process management, CPU scheduling, synchronization, deadlocks, memory, and file systems."
      },
      {
        "title": "Linux Full Course — Zero to Hero (Tamil)",
        "url": "https://www.youtube.com/playlist?list=PL20nrB6KzY4Ce4Cqjy_d1EGVH3y92WJjK",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PL20nrB6KzY4Ce4Cqjy_d1EGVH3y92WJjK",
        "channel": "SELVA Tech & ITOps",
        "language": "Tamil",
        "videoCount": "Full Playlist Series",
        "description": "Complete Ubuntu Linux command-line and administration playlist in Tamil."
      }
    ],
    semester: "Semester 4",
    resources: [
      {
        title: "CPU Scheduling Algorithms: FCFS, SJF, Priority & Round Robin",
        source: "GeeksforGeeks",
        url: "/resources/os-scheduling-gfg",
        materialId: "os-scheduling-gfg",
        description: "Gantt charts, waiting times, turnaround times, and starvation prevention.",
        category: "CPU Scheduling"
      },
      {
        title: "Process Synchronization, Semaphores & Banker's Algorithm",
        source: "GeeksforGeeks",
        url: "/resources/os-deadlocks-gfg",
        materialId: "os-deadlocks-gfg",
        description: "Allocation, Max, and Need matrices with safe sequence verification.",
        category: "Deadlocks"
      },
      {
        title: "Linux & UNIX Shell Scripting Academic Handbook",
        source: "W3Schools",
        url: "/resources/os-linux-w3schools",
        materialId: "os-linux-w3schools",
        description: "Shell variables, bash loops, POSIX commands, and file permissions.",
        category: "Shell Scripting"
      }
    ]
  },

  {
    id: "oops-java",
    code: "AD8302",
    name: "Object Oriented Programming Laboratory",
    shortTitle: "OOPL",
    discipline: "Artificial Intelligence & Data Science",
    disciplineSlug: "aids",
    shortDesc: "Master OOP principles: Classes & Objects, Encapsulation, Inheritance hierarchies, Polymorphism, Matrix traversals, Exception Handling, Collections & JDBC.",
    description: "Hands-on Object-Oriented Programming virtual laboratory focusing on robust Java class design: Student grade calculators, banking encapsulation, inheritance hierarchies, matrix spiral/wave traversals, Kadane's algorithm, custom exceptions, Java Collections, and JDBC database persistence.",
    institute: "VSB Engineering College, Karur",
    department: "Department of Artificial Intelligence & Data Science",
    difficulty: "Intermediate",
    experimentsCount: 15,
    rating: 4.97,
    ratingsCount: 450,
    iconName: "Code2",
    tags: ["Java OOP", "Inheritance", "Polymorphism", "Recursion", "Collections", "JDBC Streams"],
    bannerGradient: "from-rose-700 via-red-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/A74TOX803D0",
    englishVideo: {
      "url": "https://www.youtube-nocookie.com/embed/A74TOX803D0",
      "title": "Object Oriented Programming (Java) Complete English Suite (AD8302 — 15 Experiments)",
      "description": "Verified English Java OOP suite combining freeCodeCamp.org (4h 10m) and Programming with Mosh (2h 30m) exact chapters with focused tutorials by Bro Code, NeetCode, Telusko, Amigoscode, and Coding with John — covering OOP, inheritance, overriding/overloading, matrices, spiral order, Kadane's algorithm, custom exceptions, file I/O, Collections, Stream API, multithreading, and JDBC.",
      "duration": "4h 10m Core Course + 15 Focused Modules (22 Chapters)",
      "channel": "freeCodeCamp.org, Mosh, Bro Code, Telusko, NeetCode & Amigoscode",
      "timestamps": [
        {
          "time": "0:13:12",
          "seconds": 792,
          "title": "Exp 1: Java Data Types & Student Records",
          "url": "https://www.youtube.com/watch?v=A74TOX803D0&t=792s",
          "category": "1. Java Core & OOP Basics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/A74TOX803D0?start=792",
          "description": "freeCodeCamp.org — Java Programming for Beginners (4h 10m)."
        },
        {
          "time": "1:25:40",
          "seconds": 5140,
          "title": "Reading Console Input (Scanner)",
          "url": "https://www.youtube.com/watch?v=eIrMbAQSU34&t=5140s",
          "category": "1. Java Core & OOP Basics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/eIrMbAQSU34?start=5140",
          "description": "Programming with Mosh — Reading Input (from 2h 30m course)."
        },
        {
          "time": "3:28:38",
          "seconds": 12518,
          "title": "Exp 2 & 3: Classes, Objects & Encapsulation",
          "url": "https://www.youtube.com/watch?v=A74TOX803D0&t=12518s",
          "category": "1. Java Core & OOP Basics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/A74TOX803D0?start=12518",
          "description": "freeCodeCamp.org — Object Oriented Programming section."
        },
        {
          "time": "0:20:27",
          "seconds": 1227,
          "title": "Exp 4: Operators & Salary Calculations",
          "url": "https://www.youtube.com/watch?v=A74TOX803D0&t=1227s",
          "category": "1. Java Core & OOP Basics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/A74TOX803D0?start=1227",
          "description": "freeCodeCamp.org — Arithmetic and logical operators."
        },
        {
          "time": "1:35:13",
          "seconds": 5713,
          "title": "Exp 5: Conditional Statements (Min Balance)",
          "url": "https://www.youtube.com/watch?v=A74TOX803D0&t=5713s",
          "category": "1. Java Core & OOP Basics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/A74TOX803D0?start=5713",
          "description": "freeCodeCamp.org — If-else and branching."
        },
        {
          "time": "2:27:45",
          "seconds": 8865,
          "title": "Exp 6: Loops & Decisions (OTP Verification)",
          "url": "https://www.youtube.com/watch?v=A74TOX803D0&t=8865s",
          "category": "1. Java Core & OOP Basics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/A74TOX803D0?start=8865",
          "description": "freeCodeCamp.org — For/while iteration."
        },
        {
          "time": "9m 07s",
          "seconds": 0,
          "title": "Exp 7: Inheritance in Java (Employee Payroll)",
          "url": "https://www.youtube.com/watch?v=GTP5lVEKXaU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/GTP5lVEKXaU",
          "category": "2. Inheritance & Polymorphism",
          "description": "Bro Code — Learn Java inheritance in 9 minutes (9m 07s)."
        },
        {
          "time": "4m 33s",
          "seconds": 0,
          "title": "Exp 8: Method Overriding (University Hierarchy)",
          "url": "https://www.youtube.com/watch?v=hx_DRanBRRM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/hx_DRanBRRM",
          "category": "2. Inheritance & Polymorphism",
          "description": "Bro Code — Learn Java Method Overriding in 4 minutes (4m 33s)."
        },
        {
          "time": "6m 08s",
          "seconds": 0,
          "title": "Exp 9: Method Overloading in Java",
          "url": "https://www.youtube.com/watch?v=nhnAx79gxCM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/nhnAx79gxCM",
          "category": "2. Inheritance & Polymorphism",
          "description": "Bro Code — Learn Java overloaded methods in 6 minutes (6m 08s)."
        },
        {
          "time": "0:58:47",
          "seconds": 3527,
          "title": "Exp 10: Multi-Dimensional Arrays & Matrices",
          "url": "https://www.youtube.com/watch?v=eIrMbAQSU34&t=3527s",
          "category": "3. Matrices & Algorithms",
          "embedUrl": "https://www.youtube-nocookie.com/embed/eIrMbAQSU34?start=3527",
          "description": "Programming with Mosh — Multi-Dimensional Arrays in Java."
        },
        {
          "time": "16m 46s",
          "seconds": 0,
          "title": "Exp 11: Spiral Matrix Traversal (LC #54)",
          "url": "https://www.youtube.com/watch?v=BJnMZNwUk1M",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BJnMZNwUk1M",
          "category": "3. Matrices & Algorithms",
          "description": "NeetCode — Spiral Matrix algorithm walkthrough (16m 46s)."
        },
        {
          "time": "8m 03s",
          "seconds": 0,
          "title": "Exp 12: Maximum Subarray — Kadane's Algorithm",
          "url": "https://www.youtube.com/watch?v=5WZl3MMT0Eg",
          "embedUrl": "https://www.youtube-nocookie.com/embed/5WZl3MMT0Eg",
          "category": "3. Matrices & Algorithms",
          "description": "NeetCode — Kadane's Algorithm (8m 03s)."
        },
        {
          "time": "56m 53s",
          "seconds": 0,
          "title": "Exp 13a: Exception Handling Deep Dive",
          "url": "https://www.youtube.com/watch?v=dvTZzJLR3jA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/dvTZzJLR3jA",
          "category": "4. Exceptions, Files & Threads",
          "description": "Telusko — Exception Handling in Java (56m 53s)."
        },
        {
          "time": "3m 30s",
          "seconds": 0,
          "title": "Exp 13b: Custom User-Defined Exceptions",
          "url": "https://www.youtube.com/watch?v=V_jVp6WdW0Y",
          "embedUrl": "https://www.youtube-nocookie.com/embed/V_jVp6WdW0Y",
          "category": "4. Exceptions, Files & Threads",
          "description": "Telusko — #81 Custom Exception in Java (3m 30s)."
        },
        {
          "time": "7m 17s",
          "seconds": 0,
          "title": "Exp 13c: File Handling in Java (Telusko)",
          "url": "https://www.youtube.com/watch?v=PeRMCPRpc84",
          "embedUrl": "https://www.youtube-nocookie.com/embed/PeRMCPRpc84",
          "category": "4. Exceptions, Files & Threads",
          "description": "Telusko — 12.1 File Handling in Java Tutorial (7m 17s)."
        },
        {
          "time": "8m 17s",
          "seconds": 0,
          "title": "Exp 13d: Java File I/O (BufferedReader/Writer)",
          "url": "https://www.youtube.com/watch?v=ScUJx4aWRi0",
          "embedUrl": "https://www.youtube-nocookie.com/embed/ScUJx4aWRi0",
          "category": "4. Exceptions, Files & Threads",
          "description": "Coding with John — Java File Input/Output (8m 17s)."
        },
        {
          "time": "10m 01s",
          "seconds": 0,
          "title": "Bonus: Multithreading in Java",
          "url": "https://www.youtube.com/watch?v=r_MbozD32eo",
          "embedUrl": "https://www.youtube-nocookie.com/embed/r_MbozD32eo",
          "category": "4. Exceptions, Files & Threads",
          "description": "Coding with John — Multithreading in Java (10m 01s)."
        },
        {
          "time": "9m 40s",
          "seconds": 0,
          "title": "Exp 14a: Java ArrayLists",
          "url": "https://www.youtube.com/watch?v=wsTSREgCE5E",
          "embedUrl": "https://www.youtube-nocookie.com/embed/wsTSREgCE5E",
          "category": "5. Collections, Streams & JDBC",
          "description": "Bro Code — Learn Java arraylists in 9 minutes (9m 40s)."
        },
        {
          "time": "10m 30s",
          "seconds": 0,
          "title": "Exp 14b: Java HashMaps",
          "url": "https://www.youtube.com/watch?v=NMHk1CGb28o",
          "embedUrl": "https://www.youtube-nocookie.com/embed/NMHk1CGb28o",
          "category": "5. Collections, Streams & JDBC",
          "description": "Bro Code — Java hashmaps are easy! (10m 30s)."
        },
        {
          "time": "26m 03s",
          "seconds": 0,
          "title": "Exp 14c: Java Stream API (Telusko)",
          "url": "https://www.youtube.com/watch?v=tklkyVa7KZo",
          "embedUrl": "https://www.youtube-nocookie.com/embed/tklkyVa7KZo",
          "category": "5. Collections, Streams & JDBC",
          "description": "Telusko — Stream API in Java (26m 03s)."
        },
        {
          "time": "49m 59s",
          "seconds": 0,
          "title": "Exp 14d: Functional Programming & Streams",
          "url": "https://www.youtube.com/watch?v=f5j1TaJlc0w",
          "embedUrl": "https://www.youtube-nocookie.com/embed/f5j1TaJlc0w",
          "category": "5. Collections, Streams & JDBC",
          "description": "Amigoscode — Functional Programming with Java Streams API (49m 59s)."
        },
        {
          "time": "21m 18s",
          "seconds": 0,
          "title": "Exp 15: JDBC — Java Database Connectivity",
          "url": "https://www.youtube.com/watch?v=y_YxwyYRJek",
          "embedUrl": "https://www.youtube-nocookie.com/embed/y_YxwyYRJek",
          "category": "5. Collections, Streams & JDBC",
          "description": "Telusko — 16.1 JDBC Theory & Architecture Tutorial (21m 18s)."
        }
      ]
    },
    tamilVideo: {
      "url": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc",
      "title": "Java & OOP Complete Course in Tamil (10h 12m — code io - Tamil)",
      "description": "Complete 10h 12m Java & OOP course in Tamil by code io - Tamil (real timestamps throughout) plus Logic First Tamil's 11h 44m course for Method Overloading/Packages/Lambdas and CONQUER VICTORY's 52m JDBC Full Course in Tamil.",
      "duration": "10h 12m 04s Core + 52m JDBC (25 Chapters)",
      "channel": "code io - Tamil, Logic First Tamil & CONQUER VICTORY",
      "timestamps": [
        {
          "time": "0:00:00",
          "seconds": 0,
          "title": "Introduction & Java Setup",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc",
          "category": "1. Core Java Fundamentals",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc"
        },
        {
          "time": "0:30:22",
          "seconds": 1822,
          "title": "Variables & Datatypes",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=1822s",
          "category": "1. Core Java Fundamentals",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=1822"
        },
        {
          "time": "0:52:24",
          "seconds": 3144,
          "title": "Operators",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=3144s",
          "category": "1. Core Java Fundamentals",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=3144"
        },
        {
          "time": "1:01:32",
          "seconds": 3692,
          "title": "Conditional Statements & Switch Case",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=3692s",
          "category": "1. Core Java Fundamentals",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=3692"
        },
        {
          "time": "1:19:22",
          "seconds": 4762,
          "title": "Loops (for, while, do-while)",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=4762s",
          "category": "1. Core Java Fundamentals",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=4762"
        },
        {
          "time": "1:44:01",
          "seconds": 6241,
          "title": "Arrays & 2D Arrays",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=6241s",
          "category": "1. Core Java Fundamentals",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=6241"
        },
        {
          "time": "2:03:39",
          "seconds": 7419,
          "title": "Methods & Recursion",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=7419s",
          "category": "2. OOP Core Concepts",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=7419"
        },
        {
          "time": "2:25:19",
          "seconds": 8719,
          "title": "Classes & Objects",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=8719s",
          "category": "2. OOP Core Concepts",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=8719"
        },
        {
          "time": "2:46:14",
          "seconds": 9974,
          "title": "Access Modifiers & Constructors",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=9974s",
          "category": "2. OOP Core Concepts",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=9974"
        },
        {
          "time": "3:08:50",
          "seconds": 11330,
          "title": "Encapsulation & Abstraction",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=11330s",
          "category": "2. OOP Core Concepts",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=11330"
        },
        {
          "time": "3:15:23",
          "seconds": 11723,
          "title": "Inheritance",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=11723s",
          "category": "3. Inheritance & Polymorphism",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=11723"
        },
        {
          "time": "3:23:53",
          "seconds": 12233,
          "title": "Polymorphism & Method Overriding",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=12233s",
          "category": "3. Inheritance & Polymorphism",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=12233"
        },
        {
          "time": "3:36:20",
          "seconds": 12980,
          "title": "Types of Inheritance (Single, Multi-level, Hierarchical)",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=12980s",
          "category": "3. Inheritance & Polymorphism",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=12980"
        },
        {
          "time": "3:55:45",
          "seconds": 14145,
          "title": "Abstract Classes & Abstract Methods",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=14145s",
          "category": "3. Inheritance & Polymorphism",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=14145"
        },
        {
          "time": "4:05:54",
          "seconds": 14754,
          "title": "Interfaces & Multiple Inheritance",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=14754s",
          "category": "3. Inheritance & Polymorphism",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=14754"
        },
        {
          "time": "4:15:21",
          "seconds": 15321,
          "title": "static, final, super & this Keywords",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=15321s",
          "category": "3. Inheritance & Polymorphism",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=15321"
        },
        {
          "time": "5:32:11",
          "seconds": 19931,
          "title": "Method Overloading (Logic First Tamil)",
          "url": "https://www.youtube.com/watch?v=qOWPCPCDRZs&t=19931s",
          "category": "3. Inheritance & Polymorphism",
          "embedUrl": "https://www.youtube-nocookie.com/embed/qOWPCPCDRZs?start=19931",
          "description": "Logic First Tamil — Java Full Course (11h 44m)."
        },
        {
          "time": "4:34:30",
          "seconds": 16470,
          "title": "Scanner Class & User Input",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=16470s",
          "category": "4. Exceptions, Files & Threads",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=16470"
        },
        {
          "time": "4:41:00",
          "seconds": 16860,
          "title": "Exception Handling",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=16860s",
          "category": "4. Exceptions, Files & Threads",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=16860"
        },
        {
          "time": "5:24:12",
          "seconds": 19452,
          "title": "Reading from a File",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=19452s",
          "category": "4. Exceptions, Files & Threads",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=19452"
        },
        {
          "time": "5:34:21",
          "seconds": 20061,
          "title": "Writing to a File",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=20061s",
          "category": "4. Exceptions, Files & Threads",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=20061"
        },
        {
          "time": "5:54:05",
          "seconds": 21245,
          "title": "Multithreading (Thread, Runnable & synchronized)",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=21245s",
          "category": "4. Exceptions, Files & Threads",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=21245"
        },
        {
          "time": "10:02:39",
          "seconds": 36159,
          "title": "Lambda Expressions (Logic First Tamil)",
          "url": "https://www.youtube.com/watch?v=qOWPCPCDRZs&t=36159s",
          "category": "5. Collections, Lambdas & JDBC",
          "embedUrl": "https://www.youtube-nocookie.com/embed/qOWPCPCDRZs?start=36159",
          "description": "Logic First Tamil — Java Lambda Expressions."
        },
        {
          "time": "9:53:43",
          "seconds": 35623,
          "title": "Java Collections Framework",
          "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc&t=35623s",
          "category": "5. Collections, Lambdas & JDBC",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc?start=35623"
        },
        {
          "time": "52m 17s",
          "seconds": 0,
          "title": "Exp 15: JDBC Full Course in Tamil",
          "url": "https://www.youtube.com/watch?v=-gVOTurhZP8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-gVOTurhZP8",
          "category": "5. Collections, Lambdas & JDBC",
          "description": "CONQUER VICTORY — JDBC Full Course in Tamil (52m 17s)."
        }
      ]
    },
    playlists: [
      {
        "title": "Java Master Series Playlist (English)",
        "url": "https://www.youtube.com/playlist?list=PLsyeobzWxl7pe_IiTfNyr55kwJPWbgxB5",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLsyeobzWxl7pe_IiTfNyr55kwJPWbgxB5",
        "language": "English",
        "channel": "Telusko",
        "videoCount": "Full Playlist",
        "description": "Complete Java programming from core fundamentals to OOP, exception handling, Collections, Streams, and JDBC."
      },
      {
        "title": "Java Full Course for Beginners (Tamil)",
        "url": "https://www.youtube.com/watch?v=Gex-j7GlCHc",
        "embedUrl": "https://www.youtube-nocookie.com/embed/Gex-j7GlCHc",
        "language": "Tamil",
        "channel": "code io - Tamil",
        "videoCount": "10h 12m Full Course",
        "description": "Complete Java course in Tamil covering OOP, exceptions, file I/O, multithreading, AWT/Swing, sockets, and Collections."
      },
      {
        "title": "Java Full Course in Tamil (Basics + OOP + Mini Project)",
        "url": "https://www.youtube.com/watch?v=qOWPCPCDRZs",
        "embedUrl": "https://www.youtube-nocookie.com/embed/qOWPCPCDRZs",
        "language": "Tamil",
        "channel": "Logic First Tamil",
        "videoCount": "11h 44m Full Course",
        "description": "Full Java course in Tamil with method overloading, packages, lambda expressions, exceptions, threads, and Collections."
      },
      {
        "title": "Learn Java in Tamil Playlist",
        "url": "https://www.youtube.com/playlist?list=PLYM2_EX_xVvVXm005Gt5unmqW6GGMjHxa",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLYM2_EX_xVvVXm005Gt5unmqW6GGMjHxa",
        "language": "Tamil",
        "channel": "Logic First Tamil",
        "videoCount": "Full Playlist",
        "description": "Episode-by-episode Java OOP playlist in Tamil."
      },
      {
        "title": "OOPs in 3 Hours — Java Revision (Tamil)",
        "url": "https://www.youtube.com/watch?v=nqB3qAtDLKU",
        "embedUrl": "https://www.youtube-nocookie.com/embed/nqB3qAtDLKU",
        "language": "Tamil",
        "channel": "code io - Tamil",
        "videoCount": "3h 38m Crash Course",
        "description": "Focused 3h 38m OOP revision in Tamil covering classes, inheritance, polymorphism, exceptions, and file I/O."
      }
    ],
    semester: "Semester 3",
    resources: [
      {
        title: "Java Object-Oriented Programming (OOP) Master Guide",
        source: "GeeksforGeeks",
        url: "/resources/java-oop-gfg",
        materialId: "java-oop-gfg",
        description: "Classes, Encapsulation, Inheritance, Interfaces, Abstract Classes, and JVM internals.",
        category: "Java OOP"
      },
      {
        title: "Java Collections Framework: ArrayList, LinkedList, HashMap & HashSet",
        source: "GeeksforGeeks",
        url: "/resources/java-collections-gfg",
        materialId: "java-collections-gfg",
        description: "Collection interfaces, iterators, comparator sorting, and Stream API.",
        category: "Java Collections"
      },
      {
        title: "W3Schools Java OOP & Methods Interactive Tutorial",
        source: "W3Schools",
        url: "/resources/java-oop-w3schools",
        materialId: "java-oop-w3schools",
        description: "Syntax, methods, constructors, polymorphism, packages, and file handling.",
        category: "Interactive Java"
      }
    ]
  },

  {
    id: "data-structures",
    code: "AD8301",
    name: "Data Structures Design Laboratory",
    shortTitle: "DSDL",
    discipline: "Artificial Intelligence & Data Science",
    disciplineSlug: "aids",
    shortDesc: "Explore Singly/Doubly Linked Lists, Stacks, Queues, BSTs, AVL balancing, Tries, B-Trees, Graph traversals (BFS/DFS), Shortest Path & MST, Sorting and Hashing.",
    description: "The core foundational Data Structures & Algorithms virtual laboratory: dynamic linked allocations, stack/queue ADTs, binary search trees, self-balancing AVL trees, Trie prefix trees, B/B+ trees, Dijkstra shortest paths, Minimum Spanning Trees (Prim's & Kruskal's), and hash tables with separate chaining.",
    institute: "VSB Engineering College, Karur",
    department: "Department of Artificial Intelligence & Data Science",
    difficulty: "Intermediate",
    experimentsCount: 15,
    rating: 4.95,
    ratingsCount: 420,
    iconName: "Layers",
    tags: ["Linked Lists", "Stacks & Queues", "BST & AVL Tree", "B-Trees", "Graphs", "Sorting & Hashing"],
    bannerGradient: "from-purple-700 via-indigo-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/8hly31xKli0",
    englishVideo: {
      "url": "https://www.youtube-nocookie.com/embed/8hly31xKli0",
      "title": "Data Structures & Algorithms Complete English Suite (AD8301 — 15 Experiments)",
      "description": "Verified English DSA lecture suite combining freeCodeCamp.org's 5h 22m course with focused tutorials by mycodeschool, Neso Academy, CSE Guru, Jenny's Lectures, Abdul Bari, NeetCode, and WilliamFiset covering linked lists, stacks, infix-to-postfix, circular queues, BST, AVL, LCA, Trie, B-Trees, BFS/DFS, Dijkstra, Prim/Kruskal, binary search, sorting, and hashing.",
      "duration": "22 Verified Modules (Full Suite)",
      "channel": "freeCodeCamp.org, Abdul Bari, mycodeschool, Jenny's Lectures, WilliamFiset & NeetCode",
      "timestamps": [
        {
          "time": "0:00:00",
          "seconds": 0,
          "title": "Foundations: Introduction to Algorithms & Complexity",
          "url": "https://www.youtube.com/watch?v=8hly31xKli0",
          "category": "1. Linear Data Structures",
          "embedUrl": "https://www.youtube-nocookie.com/embed/8hly31xKli0",
          "description": "freeCodeCamp.org — Algorithms and Data Structures Tutorial (5h 22m)."
        },
        {
          "time": "1:57:44",
          "seconds": 7064,
          "title": "Exp 1: Introduction to Data Structures & Linked Lists",
          "url": "https://www.youtube.com/watch?v=8hly31xKli0&t=7064s",
          "category": "1. Linear Data Structures",
          "embedUrl": "https://www.youtube-nocookie.com/embed/8hly31xKli0?start=7064",
          "description": "freeCodeCamp.org — Arrays & Linked Lists section (starts 1:57:44)."
        },
        {
          "time": "7m 12s",
          "seconds": 0,
          "title": "Exp 2a: Doubly Linked List",
          "url": "https://www.youtube.com/watch?v=JdQeNxWCguQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/JdQeNxWCguQ",
          "category": "1. Linear Data Structures",
          "description": "mycodeschool — Data structures: Introduction to Doubly Linked List (7m 12s)."
        },
        {
          "time": "4m 28s",
          "seconds": 0,
          "title": "Exp 2b: Circular Linked List",
          "url": "https://www.youtube.com/watch?v=HMkdlu5sP4A",
          "embedUrl": "https://www.youtube-nocookie.com/embed/HMkdlu5sP4A",
          "category": "1. Linear Data Structures",
          "description": "Neso Academy — Introduction to Circular Linked List (4m 28s)."
        },
        {
          "time": "13m 08s",
          "seconds": 0,
          "title": "Exp 4: Stack Implementation using Arrays",
          "url": "https://www.youtube.com/watch?v=sFVxsglODoo",
          "embedUrl": "https://www.youtube-nocookie.com/embed/sFVxsglODoo",
          "category": "1. Linear Data Structures",
          "description": "mycodeschool — Data structures: Array implementation of stacks (13m 08s)."
        },
        {
          "time": "13m 20s",
          "seconds": 0,
          "title": "Exp 5: Infix to Postfix Conversion Algorithm",
          "url": "https://www.youtube.com/watch?v=tCXNkurP1sk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/tCXNkurP1sk",
          "category": "1. Linear Data Structures",
          "description": "CSE Guru — Algorithm to convert Infix Expression into Postfix Expression (13m 20s)."
        },
        {
          "time": "24m 18s",
          "seconds": 0,
          "title": "Exp 6a: Circular Queue using Array",
          "url": "https://www.youtube.com/watch?v=dn01XST9-bI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/dn01XST9-bI",
          "category": "1. Linear Data Structures",
          "description": "Jenny's Lectures CS IT — 4.4 Circular Queue in Data Structure (24m 18s)."
        },
        {
          "time": "14m 59s",
          "seconds": 0,
          "title": "Exp 6b: Array Implementation of Queue",
          "url": "https://www.youtube.com/watch?v=okr-XE8yTO8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/okr-XE8yTO8",
          "category": "1. Linear Data Structures",
          "description": "mycodeschool — Data structures: Array implementation of Queue (14m 59s)."
        },
        {
          "time": "16m 41s",
          "seconds": 0,
          "title": "Exp 7: Binary Search Tree (BST) Insert & Delete",
          "url": "https://www.youtube.com/watch?v=cySVml6e_Fc",
          "embedUrl": "https://www.youtube-nocookie.com/embed/cySVml6e_Fc",
          "category": "2. Trees & Indexing",
          "description": "Jenny's Lectures CS IT — 5.10 Binary Search Trees (16m 41s)."
        },
        {
          "time": "43m 08s",
          "seconds": 0,
          "title": "Exp 8: AVL Tree Insertion & Rotations",
          "url": "https://www.youtube.com/watch?v=jDM6_TnYIqE",
          "embedUrl": "https://www.youtube-nocookie.com/embed/jDM6_TnYIqE",
          "category": "2. Trees & Indexing",
          "description": "Abdul Bari — 10.1 AVL Tree - Insertion and Rotations (43m 08s)."
        },
        {
          "time": "6m 43s",
          "seconds": 0,
          "title": "Exp 9a: Lowest Common Ancestor (LCA)",
          "url": "https://www.youtube.com/watch?v=gs2LMfuOR9k",
          "embedUrl": "https://www.youtube-nocookie.com/embed/gs2LMfuOR9k",
          "category": "2. Trees & Indexing",
          "description": "NeetCode — Lowest Common Ancestor of a BST (6m 43s)."
        },
        {
          "time": "18m 55s",
          "seconds": 0,
          "title": "Exp 9b: Implement Trie (Prefix Tree)",
          "url": "https://www.youtube.com/watch?v=oobqoCJlHA0",
          "embedUrl": "https://www.youtube-nocookie.com/embed/oobqoCJlHA0",
          "category": "2. Trees & Indexing",
          "description": "NeetCode — Implement Trie (Prefix Tree) (18m 55s)."
        },
        {
          "time": "51m 08s",
          "seconds": 0,
          "title": "Exp 9c: Binary Heap, Heapify & Priority Queue",
          "url": "https://www.youtube.com/watch?v=HqPJF2L5h9U",
          "embedUrl": "https://www.youtube-nocookie.com/embed/HqPJF2L5h9U",
          "category": "2. Trees & Indexing",
          "description": "Abdul Bari — 2.6.3 Heap - Heap Sort - Heapify - Priority Queues (51m 08s)."
        },
        {
          "time": "39m 41s",
          "seconds": 0,
          "title": "Exp 10: B-Trees and B+ Trees Indexing",
          "url": "https://www.youtube.com/watch?v=aZjYr87r1b8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/aZjYr87r1b8",
          "category": "2. Trees & Indexing",
          "description": "Abdul Bari — 10.2 B Trees and B+ Trees (39m 41s)."
        },
        {
          "time": "7m 23s",
          "seconds": 0,
          "title": "Exp 11a: Breadth First Search (BFS)",
          "url": "https://www.youtube.com/watch?v=oDqjPvD54Ss",
          "embedUrl": "https://www.youtube-nocookie.com/embed/oDqjPvD54Ss",
          "category": "3. Graph Algorithms",
          "description": "WilliamFiset — Breadth First Search Algorithm (7m 23s)."
        },
        {
          "time": "10m 20s",
          "seconds": 0,
          "title": "Exp 11b: Depth First Search (DFS)",
          "url": "https://www.youtube.com/watch?v=7fujbpJ0LB4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/7fujbpJ0LB4",
          "category": "3. Graph Algorithms",
          "description": "WilliamFiset — Depth First Search Algorithm (10m 20s)."
        },
        {
          "time": "18m 35s",
          "seconds": 0,
          "title": "Exp 12a: Dijkstra Shortest Path Algorithm",
          "url": "https://www.youtube.com/watch?v=XB4MIexjvY0",
          "embedUrl": "https://www.youtube-nocookie.com/embed/XB4MIexjvY0",
          "category": "3. Graph Algorithms",
          "description": "Abdul Bari — 3.6 Dijkstra Algorithm (18m 35s)."
        },
        {
          "time": "20m 12s",
          "seconds": 0,
          "title": "Exp 12b: Prim's & Kruskal's MST Algorithms",
          "url": "https://www.youtube.com/watch?v=4ZlRH0eK-qQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/4ZlRH0eK-qQ",
          "category": "3. Graph Algorithms",
          "description": "Abdul Bari — 3.5 Prims and Kruskals Algorithms (20m 12s)."
        },
        {
          "time": "12m 45s",
          "seconds": 0,
          "title": "Exp 13: Binary Search Algorithm",
          "url": "https://www.youtube.com/watch?v=j5uXyPJ0Pew",
          "embedUrl": "https://www.youtube-nocookie.com/embed/j5uXyPJ0Pew",
          "category": "4. Searching, Sorting & Hashing",
          "description": "mycodeschool — What is binary search (12m 45s)."
        },
        {
          "time": "20m 23s",
          "seconds": 0,
          "title": "Exp 14a: Merge Sort Algorithm",
          "url": "https://www.youtube.com/watch?v=mB5HXBb_HY8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/mB5HXBb_HY8",
          "category": "4. Searching, Sorting & Hashing",
          "description": "Abdul Bari — 2.7.2 Merge Sort Algorithm (20m 23s)."
        },
        {
          "time": "13m 42s",
          "seconds": 0,
          "title": "Exp 14b: QuickSort Algorithm",
          "url": "https://www.youtube.com/watch?v=7h1s2SojIRw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/7h1s2SojIRw",
          "category": "4. Searching, Sorting & Hashing",
          "description": "Abdul Bari — 2.8.1 QuickSort Algorithm (13m 42s)."
        },
        {
          "time": "11m 47s",
          "seconds": 0,
          "title": "Exp 15: Hash Tables — Separate Chaining",
          "url": "https://www.youtube.com/watch?v=Av9kwXkuQFw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Av9kwXkuQFw",
          "category": "4. Searching, Sorting & Hashing",
          "description": "WilliamFiset — Hash table separate chaining source code (11m 47s)."
        }
      ]
    },
    tamilVideo: {
      "url": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc",
      "title": "Data Structures & Algorithms Complete Tamil Suite (Linear + Non-Linear)",
      "description": "Verified Tamil DSA suite combining code io - Tamil's 11h 32m Linear DSA course, Adi Explains' 10h 12m Full DSA course (Hashing, Trees, BST, Heap, BFS/DFS, Trie), and focused Tamil lectures from Logic First Tamil, 4G Silver Academy, Learn CS with Selvi, SS Computer Studies, and CONQUER VICTORY.",
      "duration": "11h 32m Linear + 10h 12m Full DSA + 9 Focused Modules (30 Chapters)",
      "channel": "code io - Tamil, Adi Explains, Logic First Tamil & More",
      "timestamps": [
        {
          "time": "0:00:00",
          "seconds": 0,
          "title": "Roadmap & DSA Overview",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc",
          "category": "1. Linear DSA (code io - Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc"
        },
        {
          "time": "0:36:20",
          "seconds": 2180,
          "title": "Time & Space Complexity",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=2180s",
          "category": "1. Linear DSA (code io - Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=2180"
        },
        {
          "time": "1:12:56",
          "seconds": 4376,
          "title": "Array Indexing, Operations & Dynamic Arrays",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=4376s",
          "category": "1. Linear DSA (code io - Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=4376"
        },
        {
          "time": "2:36:50",
          "seconds": 9410,
          "title": "Exp 1: Singly Linked List & Implementation",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=9410s",
          "category": "1. Linear DSA (code io - Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=9410"
        },
        {
          "time": "4:01:11",
          "seconds": 14471,
          "title": "Exp 3: Reversing a Linked List",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=14471s",
          "category": "1. Linear DSA (code io - Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=14471"
        },
        {
          "time": "4:26:18",
          "seconds": 15978,
          "title": "Exp 2a: Doubly Linked List",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=15978s",
          "category": "1. Linear DSA (code io - Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=15978"
        },
        {
          "time": "5:01:01",
          "seconds": 18061,
          "title": "Exp 2b: Circular Linked List",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=18061s",
          "category": "1. Linear DSA (code io - Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=18061"
        },
        {
          "time": "6:02:54",
          "seconds": 21774,
          "title": "Exp 4: Stack (Arrays & Linked List)",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=21774s",
          "category": "1. Linear DSA (code io - Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=21774"
        },
        {
          "time": "13m 31s",
          "seconds": 0,
          "title": "Exp 5: Infix to Postfix Conversion in Tamil",
          "url": "https://www.youtube.com/watch?v=v9KLhKWM57c",
          "embedUrl": "https://www.youtube-nocookie.com/embed/v9KLhKWM57c",
          "category": "1. Linear DSA (code io - Tamil)",
          "description": "4G Silver Academy தமிழ் — Infix to Postfix Expression in Tamil (13m 31s)."
        },
        {
          "time": "6:33:01",
          "seconds": 23581,
          "title": "Balanced Parentheses (Stack App)",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=23581s",
          "category": "1. Linear DSA (code io - Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=23581"
        },
        {
          "time": "6:56:07",
          "seconds": 24967,
          "title": "Exp 6a: Queue (Arrays & Linked List)",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=24967s",
          "category": "1. Linear DSA (code io - Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=24967"
        },
        {
          "time": "13m 27s",
          "seconds": 0,
          "title": "Exp 6b: Circular Queue in Tamil",
          "url": "https://www.youtube.com/watch?v=7qYmAalR0N8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/7qYmAalR0N8",
          "category": "1. Linear DSA (code io - Tamil)",
          "description": "4G Silver Academy தமிழ் — Circular Queue Enqueue/Dequeue (13m 27s)."
        },
        {
          "time": "35m 44s",
          "seconds": 0,
          "title": "Exp 7a: BST Insert & Search (Logic First Tamil)",
          "url": "https://www.youtube.com/watch?v=kvQPWzPsQZ8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/kvQPWzPsQZ8",
          "category": "2. Trees & Non-Linear DSA",
          "description": "Logic First Tamil — Binary Search Tree Insert and Search (35m 44s)."
        },
        {
          "time": "34m 34s",
          "seconds": 0,
          "title": "Exp 7b: BST Delete a Node (Logic First Tamil)",
          "url": "https://www.youtube.com/watch?v=C_7RDUMMqo8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/C_7RDUMMqo8",
          "category": "2. Trees & Non-Linear DSA",
          "description": "Logic First Tamil — Binary Search Tree Delete a Node (34m 34s)."
        },
        {
          "time": "2:32:00",
          "seconds": 9120,
          "title": "Binary Tree Part-1 (Adi Explains)",
          "url": "https://www.youtube.com/watch?v=zy16L5yCcKg&t=9120s",
          "category": "2. Trees & Non-Linear DSA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zy16L5yCcKg?start=9120",
          "description": "Adi Explains — DSA Full Course in Tamil (10h 12m)."
        },
        {
          "time": "4:56:52",
          "seconds": 17812,
          "title": "Heap Tree (Min & Max Heap)",
          "url": "https://www.youtube.com/watch?v=zy16L5yCcKg&t=17812s",
          "category": "2. Trees & Non-Linear DSA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zy16L5yCcKg?start=17812",
          "description": "Adi Explains — Min & Max Heap in Tamil."
        },
        {
          "time": "23m 06s",
          "seconds": 0,
          "title": "Exp 9a: Huffman Tree & Coding in Tamil",
          "url": "https://www.youtube.com/watch?v=Cd6CdEhHo-s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Cd6CdEhHo-s",
          "category": "2. Trees & Non-Linear DSA",
          "description": "4G Silver Academy தமிழ் — Huffman's Algorithm in Tamil (23m 06s)."
        },
        {
          "time": "6:58:43",
          "seconds": 25123,
          "title": "Exp 9b: Trie Data Structure (Adi Explains)",
          "url": "https://www.youtube.com/watch?v=zy16L5yCcKg&t=25123s",
          "category": "2. Trees & Non-Linear DSA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zy16L5yCcKg?start=25123",
          "description": "Adi Explains — Trie Prefix Tree in Tamil."
        },
        {
          "time": "8m 12s",
          "seconds": 0,
          "title": "Exp 10: B-Tree in Tamil",
          "url": "https://www.youtube.com/watch?v=K1_5jDSPFJw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/K1_5jDSPFJw",
          "category": "2. Trees & Non-Linear DSA",
          "description": "SS Computer Studies — B Tree in Tamil (8m 12s)."
        },
        {
          "time": "5:53:58",
          "seconds": 21238,
          "title": "Exp 11a: Graph BFS (Adi Explains)",
          "url": "https://www.youtube.com/watch?v=zy16L5yCcKg&t=21238s",
          "category": "3. Graph Algorithms (Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zy16L5yCcKg?start=21238",
          "description": "Adi Explains — Breadth First Search in Tamil."
        },
        {
          "time": "6:10:42",
          "seconds": 22242,
          "title": "Exp 11b: Graph DFS (Adi Explains)",
          "url": "https://www.youtube.com/watch?v=zy16L5yCcKg&t=22242s",
          "category": "3. Graph Algorithms (Tamil)",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zy16L5yCcKg?start=22242",
          "description": "Adi Explains — Depth First Search in Tamil."
        },
        {
          "time": "40m 43s",
          "seconds": 0,
          "title": "Exp 11c: Graph Representation, BFS vs DFS",
          "url": "https://www.youtube.com/watch?v=sGkzVoIM1g0",
          "embedUrl": "https://www.youtube-nocookie.com/embed/sGkzVoIM1g0",
          "category": "3. Graph Algorithms (Tamil)",
          "description": "Learn CS with Selvi — Graph Representation & Traversal in Tamil (40m 43s)."
        },
        {
          "time": "12m 46s",
          "seconds": 0,
          "title": "Exp 12a: Dijkstra Shortest Path in Tamil",
          "url": "https://www.youtube.com/watch?v=Ig4LsKnTsQA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Ig4LsKnTsQA",
          "category": "3. Graph Algorithms (Tamil)",
          "description": "CONQUER VICTORY — #30 Dijkstra Algorithm in Tamil (12m 46s)."
        },
        {
          "time": "46m 57s",
          "seconds": 0,
          "title": "Exp 12b: Prim's & Kruskal's MST in Tamil",
          "url": "https://www.youtube.com/watch?v=gRb1O7JDvlw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/gRb1O7JDvlw",
          "category": "3. Graph Algorithms (Tamil)",
          "description": "Learn CS with Selvi — Minimum Spanning Tree (Prim's & Kruskal's) in Tamil (46m 57s)."
        },
        {
          "time": "7:35:19",
          "seconds": 27319,
          "title": "Exp 13a: Linear Search",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=27319s",
          "category": "4. Searching, Sorting & Hashing",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=27319"
        },
        {
          "time": "8:03:53",
          "seconds": 29033,
          "title": "Exp 13b: Binary Search",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=29033s",
          "category": "4. Searching, Sorting & Hashing",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=29033"
        },
        {
          "time": "8:44:55",
          "seconds": 31495,
          "title": "Exp 14a: Bubble Sort",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=31495s",
          "category": "4. Searching, Sorting & Hashing",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=31495"
        },
        {
          "time": "9:53:55",
          "seconds": 35635,
          "title": "Exp 14b: Merge Sort",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=35635s",
          "category": "4. Searching, Sorting & Hashing",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=35635"
        },
        {
          "time": "10:47:55",
          "seconds": 38875,
          "title": "Exp 14c: Quick Sort",
          "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc&t=38875s",
          "category": "4. Searching, Sorting & Hashing",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc?start=38875"
        },
        {
          "time": "1:58:10",
          "seconds": 7090,
          "title": "Exp 15: Hashing & Hash Tables (Adi Explains)",
          "url": "https://www.youtube.com/watch?v=zy16L5yCcKg&t=7090s",
          "category": "4. Searching, Sorting & Hashing",
          "embedUrl": "https://www.youtube-nocookie.com/embed/zy16L5yCcKg?start=7090",
          "description": "Adi Explains — Hashing in Tamil."
        }
      ]
    },
    playlists: [
      {
        "title": "Java + DSA + Interview Preparation Course (English)",
        "url": "https://www.youtube.com/playlist?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ",
        "language": "English",
        "channel": "Kunal Kushwaha",
        "videoCount": "Full Playlist",
        "description": "Complete Java DSA course covering arrays, linked lists, stacks, queues, trees, recursion, sorting, and searching."
      },
      {
        "title": "DSA Essentials Full Course — Linear DS (Tamil)",
        "url": "https://www.youtube.com/watch?v=iaB-gysl6Fc",
        "embedUrl": "https://www.youtube-nocookie.com/embed/iaB-gysl6Fc",
        "language": "Tamil",
        "channel": "code io - Tamil",
        "videoCount": "11h 32m Full Course",
        "description": "Complexity analysis, arrays, singly/doubly/circular linked lists, stacks, queues, searching, and sorting in Tamil."
      },
      {
        "title": "Data Structures & Algorithms Full Course (Tamil)",
        "url": "https://www.youtube.com/watch?v=zy16L5yCcKg",
        "embedUrl": "https://www.youtube-nocookie.com/embed/zy16L5yCcKg",
        "language": "Tamil",
        "channel": "Adi Explains",
        "videoCount": "10h 12m Full Course",
        "description": "Complete Tamil DSA course covering linked lists, hashing, binary trees, BST, heap, graph BFS/DFS, DSU, trie, and DP."
      },
      {
        "title": "Data Structures and Algorithms in Java Playlist (Tamil)",
        "url": "https://www.youtube.com/playlist?list=PLYM2_EX_xVvX7_AmNY-Deacp3rT3MIXnE",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLYM2_EX_xVvX7_AmNY-Deacp3rT3MIXnE",
        "language": "Tamil",
        "channel": "Logic First Tamil",
        "videoCount": "Full Playlist",
        "description": "Java-based DSA lectures in Tamil by Logic First Tamil."
      },
      {
        "title": "Data Structures and Algorithms in C/C++ Playlist (Tamil)",
        "url": "https://www.youtube.com/playlist?list=PLYM2_EX_xVvVMXkQt4qqosJTplBq5v5oX",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLYM2_EX_xVvVMXkQt4qqosJTplBq5v5oX",
        "language": "Tamil",
        "channel": "Logic First Tamil",
        "videoCount": "Full Playlist",
        "description": "C/C++-based DSA lectures in Tamil by Logic First Tamil."
      }
    ],
    semester: "Semester 3",
    resources: [
      {
        title: "Data Structures & Algorithms Complete Academic Handbook",
        source: "GeeksforGeeks",
        url: "/resources/dsa-complete-guide",
        materialId: "dsa-complete-guide",
        description: "Linear and hierarchical data structures, Big-O asymptotic notations, and LeetCode problems.",
        category: "DSA Fundamentals"
      },
      {
        title: "Binary Search Trees & Self-Balancing AVL Trees",
        source: "GeeksforGeeks",
        url: "/resources/dsa-trees-gfg",
        materialId: "dsa-trees-gfg",
        description: "Insertion, deletion, tree balancing rotations, and disk-oriented multi-way indexing.",
        category: "Trees & Graphs"
      },
      {
        title: "Java Data Structures & Collections Framework Reference",
        source: "W3Schools",
        url: "/resources/dsa-java-w3schools",
        materialId: "dsa-java-w3schools",
        description: "Interactive visual diagrams, step-by-step algorithms, and animated simulations.",
        category: "Interactive DSA"
      }
    ]
  },

  {
    id: "dbms-lab",
    code: "AD8303",
    name: "Database Management Systems Laboratory",
    shortTitle: "DBMSL",
    discipline: "Artificial Intelligence & Data Science",
    disciplineSlug: "aids",
    shortDesc: "Master DDL/DML, Set Operations, Complex Joins, Views & B-Tree indexing, PL/SQL control structures, Stored Procedures, Triggers, Exceptions, and TCL ACID transactions.",
    description: "Welcome to the Database Management System Virtual Laboratory. Master relational schema design with integrity constraints, advanced SQL query optimizations (Joins, Correlated Subqueries, B-Tree Indexes), PL/SQL programming with explicit cursors, parameterized stored procedures, automated database triggers, and ACID transaction control.",
    institute: "VSB Engineering College, Karur",
    department: "Department of Artificial Intelligence & Data Science",
    difficulty: "Intermediate",
    experimentsCount: 15,
    rating: 4.93,
    ratingsCount: 312,
    iconName: "Database",
    tags: ["SQL DDL/DML", "Joins & Subqueries", "Views & Indexes", "PL/SQL", "Procedures & Triggers", "ACID TCL"],
    bannerGradient: "from-emerald-700 via-teal-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/HXV3zeQKqGY",
    englishVideo: {
      "url": "https://www.youtube-nocookie.com/embed/HXV3zeQKqGY",
      "title": "DBMS & SQL Complete English Suite (AD8303 — 15 Experiments)",
      "description": "Verified English DBMS & SQL suite combining freeCodeCamp.org SQL (4h 20m) & Database Design (8h 07m) and Programming with Mosh (3h 10m) exact chapters with focused tutorials by ByteByteGo, Techdose, Alex The Analyst, Socratica, Bro Code, and nuve.",
      "duration": "4h 20m Core Course + 11 Focused Modules (20 Chapters)",
      "channel": "freeCodeCamp.org, Mosh, Bro Code, Alex The Analyst, Socratica & ByteByteGo",
      "timestamps": [
        {
          "time": "3:42:12",
          "seconds": 13332,
          "title": "Exp 1a: ER Diagrams Introduction",
          "url": "https://www.youtube.com/watch?v=HXV3zeQKqGY&t=13332s",
          "category": "1. Schema Design & Theory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/HXV3zeQKqGY?start=13332",
          "description": "freeCodeCamp.org — SQL Tutorial (4h 20m)."
        },
        {
          "time": "4:08:34",
          "seconds": 14914,
          "title": "Exp 1b: Converting ER Diagrams to Schemas",
          "url": "https://www.youtube.com/watch?v=HXV3zeQKqGY&t=14914s",
          "category": "1. Schema Design & Theory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/HXV3zeQKqGY?start=14914",
          "description": "freeCodeCamp.org — Mapping ER entities/relationships to tables."
        },
        {
          "time": "5:35:14",
          "seconds": 20114,
          "title": "Exp 2: Database Normalization (1NF, 2NF, 3NF)",
          "url": "https://www.youtube.com/watch?v=ztHopE5Wnpc&t=20114s",
          "category": "1. Schema Design & Theory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/ztHopE5Wnpc?start=20114",
          "description": "freeCodeCamp.org — Database Design Course (8h 07m)."
        },
        {
          "time": "4m 57s",
          "seconds": 0,
          "title": "Exp 3a: ACID Properties in Databases",
          "url": "https://www.youtube.com/watch?v=GAe5oB742dw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/GAe5oB742dw",
          "category": "1. Schema Design & Theory",
          "description": "ByteByteGo — ACID Properties in Databases With Examples (4m 57s)."
        },
        {
          "time": "8m 48s",
          "seconds": 0,
          "title": "Exp 3b: BASE Properties & CAP Trade-offs",
          "url": "https://www.youtube.com/watch?v=l8SoqbLNN7Q",
          "embedUrl": "https://www.youtube-nocookie.com/embed/l8SoqbLNN7Q",
          "category": "1. Schema Design & Theory",
          "description": "Techdose — BASE properties in DBMS (8m 48s)."
        },
        {
          "time": "1:15:49",
          "seconds": 4549,
          "title": "Exp 4: DDL — Creating & Altering Tables",
          "url": "https://www.youtube.com/watch?v=HXV3zeQKqGY&t=4549s",
          "category": "2. DDL, DML & Constraints",
          "embedUrl": "https://www.youtube-nocookie.com/embed/HXV3zeQKqGY?start=4549",
          "description": "freeCodeCamp.org — CREATE TABLE and schema definitions."
        },
        {
          "time": "1:48:11",
          "seconds": 6491,
          "title": "Exp 5: DML — INSERT, UPDATE & DELETE",
          "url": "https://www.youtube.com/watch?v=HXV3zeQKqGY&t=6491s",
          "category": "2. DDL, DML & Constraints",
          "embedUrl": "https://www.youtube-nocookie.com/embed/HXV3zeQKqGY?start=6491",
          "description": "freeCodeCamp.org — Modifying relational records."
        },
        {
          "time": "5m 54s",
          "seconds": 0,
          "title": "Exp 6: DELETE vs DROP vs TRUNCATE in SQL",
          "url": "https://www.youtube.com/watch?v=2lToaeFbAxQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/2lToaeFbAxQ",
          "category": "2. DDL, DML & Constraints",
          "description": "learn by doing it — DELETE vs DROP vs TRUNCATE comparison (5m 54s)."
        },
        {
          "time": "1:38:17",
          "seconds": 5897,
          "title": "Exp 7: SQL Constraints (PK, FK, UNIQUE, CHECK)",
          "url": "https://www.youtube.com/watch?v=HXV3zeQKqGY&t=5897s",
          "category": "2. DDL, DML & Constraints",
          "embedUrl": "https://www.youtube-nocookie.com/embed/HXV3zeQKqGY?start=5897",
          "description": "freeCodeCamp.org — Enforcing relational integrity."
        },
        {
          "time": "0:38:18",
          "seconds": 2298,
          "title": "Exp 8a: WHERE, AND, OR & NOT Filtering",
          "url": "https://www.youtube.com/watch?v=7S_tz1z_5bA&t=2298s",
          "category": "3. Queries, Joins & Analytics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/7S_tz1z_5bA?start=2298",
          "description": "Programming with Mosh — SQL Course for Beginners (3h 10m)."
        },
        {
          "time": "0:51:38",
          "seconds": 3098,
          "title": "Exp 8b: IN, BETWEEN, LIKE & ORDER BY",
          "url": "https://www.youtube.com/watch?v=7S_tz1z_5bA&t=3098s",
          "category": "3. Queries, Joins & Analytics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/7S_tz1z_5bA?start=3098",
          "description": "Programming with Mosh — IN, BETWEEN, LIKE & ORDER BY clauses."
        },
        {
          "time": "3m 31s",
          "seconds": 0,
          "title": "Exp 9: Aggregate Functions, GROUP BY & HAVING",
          "url": "https://www.youtube.com/watch?v=tYBOMw7Ob8E",
          "embedUrl": "https://www.youtube-nocookie.com/embed/tYBOMw7Ob8E",
          "category": "3. Queries, Joins & Analytics",
          "description": "Alex The Analyst — Having Clause (3m 31s)."
        },
        {
          "time": "13m 28s",
          "seconds": 0,
          "title": "Exp 10: SQL Window Functions (ROW_NUMBER, RANK, DENSE_RANK)",
          "url": "https://www.youtube.com/watch?v=7NBt0V8ebGk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/7NBt0V8ebGk",
          "category": "3. Queries, Joins & Analytics",
          "description": "Alex The Analyst — Window Functions in MySQL (13m 28s)."
        },
        {
          "time": "10m 26s",
          "seconds": 0,
          "title": "Exp 11a: SQL Joins Explained (INNER/LEFT/RIGHT/FULL)",
          "url": "https://www.youtube.com/watch?v=9yeOJ0ZMUYw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/9yeOJ0ZMUYw",
          "category": "3. Queries, Joins & Analytics",
          "description": "Socratica — SQL Joins Explained (10m 26s)."
        },
        {
          "time": "3:11:49",
          "seconds": 11509,
          "title": "Exp 11b: Nested Subqueries",
          "url": "https://www.youtube.com/watch?v=HXV3zeQKqGY&t=11509s",
          "category": "3. Queries, Joins & Analytics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/HXV3zeQKqGY?start=11509",
          "description": "freeCodeCamp.org — Nested Queries section."
        },
        {
          "time": "6m 02s",
          "seconds": 0,
          "title": "Exp 12a: SQL Views",
          "url": "https://www.youtube.com/watch?v=wciubfRhvtM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/wciubfRhvtM",
          "category": "4. Views, Indexes & Procedural SQL",
          "description": "Bro Code — MySQL VIEWS are awesome (6m 02s)."
        },
        {
          "time": "6m 25s",
          "seconds": 0,
          "title": "Exp 12b: SQL Indexes & Performance",
          "url": "https://www.youtube.com/watch?v=t0grczCICMk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/t0grczCICMk",
          "category": "4. Views, Indexes & Procedural SQL",
          "description": "Bro Code — MySQL INDEXES are awesome (6m 25s)."
        },
        {
          "time": "8m 02s",
          "seconds": 0,
          "title": "Exp 13: MySQL Stored Procedures",
          "url": "https://www.youtube.com/watch?v=oagHZwY9JJY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/oagHZwY9JJY",
          "category": "4. Views, Indexes & Procedural SQL",
          "description": "Bro Code — MySQL STORED PROCEDURES (8m 02s)."
        },
        {
          "time": "1m 52s",
          "seconds": 0,
          "title": "Exp 14: Transactions & SAVEPOINT Partial Rollback",
          "url": "https://www.youtube.com/watch?v=X59LqlzEqlY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/X59LqlzEqlY",
          "category": "4. Views, Indexes & Procedural SQL",
          "description": "nuve — SAVEPOINT: undo just part of it (1m 52s)."
        },
        {
          "time": "16m 50s",
          "seconds": 0,
          "title": "Exp 15: MySQL Triggers (BEFORE/AFTER)",
          "url": "https://www.youtube.com/watch?v=jVbj72YO-8s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/jVbj72YO-8s",
          "category": "4. Views, Indexes & Procedural SQL",
          "description": "Bro Code — MySQL TRIGGERS (16m 50s)."
        }
      ]
    },
    tamilVideo: {
      "url": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0",
      "title": "SQL & DBMS Complete Course in Tamil (7h 54m — code io - Tamil)",
      "description": "Verified Tamil DBMS & SQL suite built around code io - Tamil's 7h 54m full course (exact chapters covering DDL/DML, constraints, joins, views, indexes, subqueries, group by, window functions, stored procedures, triggers, normalization, and ER diagrams) plus Logic First Tamil (Stored Procedures/Functions/Cursors), Hareesh Rajendran (ACID/CAP), Tutor Joe's (DROP/DELETE, Transactions), 4G Silver Academy (Normalization/BCNF), and NIC IT ACADEMY (PL/SQL).",
      "duration": "7h 54m 06s Core + 5 Focused Modules (28 Chapters)",
      "channel": "code io - Tamil, Logic First Tamil, Tutor Joe's & More",
      "timestamps": [
        {
          "time": "0:00:00",
          "seconds": 0,
          "title": "Introduction to DBMS & SQL",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0",
          "category": "1. Schema Design & Theory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0"
        },
        {
          "time": "7:32:41",
          "seconds": 27161,
          "title": "Exp 1: ER Diagram",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=27161s",
          "category": "1. Schema Design & Theory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=27161"
        },
        {
          "time": "6:48:14",
          "seconds": 24494,
          "title": "Exp 2a: Normalization (code io - Tamil)",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=24494s",
          "category": "1. Schema Design & Theory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=24494"
        },
        {
          "time": "11m 08s",
          "seconds": 0,
          "title": "Exp 2b: Normalization 1NF, 2NF, 3NF, BCNF",
          "url": "https://www.youtube.com/watch?v=iuXwecl_2nQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iuXwecl_2nQ",
          "category": "1. Schema Design & Theory",
          "description": "4G Silver Academy தமிழ் — Normalization in Tamil (11m 08s)."
        },
        {
          "time": "7m 24s",
          "seconds": 0,
          "title": "Exp 2c: BCNF Deep Dive in Tamil",
          "url": "https://www.youtube.com/watch?v=1fkBC9caWJQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/1fkBC9caWJQ",
          "category": "1. Schema Design & Theory",
          "description": "GV Space — Boyce Codd Normal Form in Tamil (7m 24s)."
        },
        {
          "time": "0:02:29",
          "seconds": 149,
          "title": "Exp 3a: ACID Properties (Hareesh Rajendran)",
          "url": "https://www.youtube.com/watch?v=mDFXzRBpJTI&t=149s",
          "category": "1. Schema Design & Theory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/mDFXzRBpJTI?start=149",
          "description": "Hareesh Rajendran — DBMS Complete Course in Tamil (46m)."
        },
        {
          "time": "0:41:32",
          "seconds": 2492,
          "title": "Exp 3b: CAP Theorem (Hareesh Rajendran)",
          "url": "https://www.youtube.com/watch?v=mDFXzRBpJTI&t=2492s",
          "category": "1. Schema Design & Theory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/mDFXzRBpJTI?start=2492",
          "description": "Hareesh Rajendran — CAP Theorem in Tamil."
        },
        {
          "time": "0:17:22",
          "seconds": 1042,
          "title": "Exp 4a: CREATE, DROP & ALTER Database",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=1042s",
          "category": "2. DDL, DML & Constraints",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=1042"
        },
        {
          "time": "0:28:00",
          "seconds": 1680,
          "title": "Exp 4b: CREATE, RENAME & ALTER Table",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=1680s",
          "category": "2. DDL, DML & Constraints",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=1680"
        },
        {
          "time": "0:44:02",
          "seconds": 2642,
          "title": "Exp 5a: INSERT Rows",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=2642s",
          "category": "2. DDL, DML & Constraints",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=2642"
        },
        {
          "time": "1:08:41",
          "seconds": 4121,
          "title": "Exp 5b: UPDATE & DELETE Queries",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=4121s",
          "category": "2. DDL, DML & Constraints",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=4121"
        },
        {
          "time": "3:20:43",
          "seconds": 12043,
          "title": "Exp 6: DROP vs DELETE Table (Tutor Joe's)",
          "url": "https://www.youtube.com/watch?v=19KHUg7_peQ&t=12043s",
          "category": "2. DDL, DML & Constraints",
          "embedUrl": "https://www.youtube-nocookie.com/embed/19KHUg7_peQ?start=12043",
          "description": "Tutor Joe's Stanley — Complete MySQL Tutorial in Tamil (9h 34m)."
        },
        {
          "time": "1:31:20",
          "seconds": 5480,
          "title": "Exp 7: Constraints, PK, AUTO_INCREMENT & FK",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=5480s",
          "category": "2. DDL, DML & Constraints",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=5480"
        },
        {
          "time": "0:56:25",
          "seconds": 3385,
          "title": "Exp 8a: SELECT & WHERE Clause",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=3385s",
          "category": "3. Queries, Joins & Analytics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=3385"
        },
        {
          "time": "3:26:38",
          "seconds": 12398,
          "title": "Exp 8b: Wildcards, ORDER BY & LIMIT",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=12398s",
          "category": "3. Queries, Joins & Analytics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=12398"
        },
        {
          "time": "5:10:53",
          "seconds": 18653,
          "title": "Exp 9: GROUP BY & HAVING",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=18653s",
          "category": "3. Queries, Joins & Analytics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=18653"
        },
        {
          "time": "5:23:42",
          "seconds": 19422,
          "title": "Exp 10: SQL Window Functions",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=19422s",
          "category": "3. Queries, Joins & Analytics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=19422"
        },
        {
          "time": "2:40:45",
          "seconds": 9645,
          "title": "Exp 11a: Joins & Self Joins",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=9645s",
          "category": "3. Queries, Joins & Analytics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=9645"
        },
        {
          "time": "4:57:03",
          "seconds": 17823,
          "title": "Exp 11b: Subqueries",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=17823s",
          "category": "3. Queries, Joins & Analytics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=17823"
        },
        {
          "time": "4:26:46",
          "seconds": 16006,
          "title": "Exp 12a: Views in SQL",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=16006s",
          "category": "4. Views, Indexes & Procedural SQL",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=16006"
        },
        {
          "time": "4:40:12",
          "seconds": 16812,
          "title": "Exp 12b: Indexes in SQL",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=16812s",
          "category": "4. Views, Indexes & Procedural SQL",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=16812"
        },
        {
          "time": "5:52:52",
          "seconds": 21172,
          "title": "Exp 13a: Stored Procedures (code io - Tamil)",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=21172s",
          "category": "4. Views, Indexes & Procedural SQL",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=21172"
        },
        {
          "time": "1h 26m 46s",
          "seconds": 0,
          "title": "Exp 13b: Stored Procedure, Function & Cursor",
          "url": "https://www.youtube.com/watch?v=EGx_7MGWZnE",
          "embedUrl": "https://www.youtube-nocookie.com/embed/EGx_7MGWZnE",
          "category": "4. Views, Indexes & Procedural SQL",
          "description": "Logic First Tamil — SQL Intermediate Course (1h 26m 46s)."
        },
        {
          "time": "1h 25m 07s",
          "seconds": 0,
          "title": "Exp 13c: Oracle PL/SQL Tutorial in Tamil",
          "url": "https://www.youtube.com/watch?v=yTxmoDLy_7I",
          "embedUrl": "https://www.youtube-nocookie.com/embed/yTxmoDLy_7I",
          "category": "4. Views, Indexes & Procedural SQL",
          "description": "NIC IT ACADEMY — PLSQL Tutorial for beginners in Tamil (1h 25m 07s)."
        },
        {
          "time": "1:21:46",
          "seconds": 4906,
          "title": "Exp 14a: ROLLBACK in SQL (code io - Tamil)",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=4906s",
          "category": "4. Views, Indexes & Procedural SQL",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=4906"
        },
        {
          "time": "7:44:00",
          "seconds": 27840,
          "title": "Exp 14b: AutoCommit, Commit & Rollback (Tutor Joe's)",
          "url": "https://www.youtube.com/watch?v=19KHUg7_peQ&t=27840s",
          "category": "4. Views, Indexes & Procedural SQL",
          "embedUrl": "https://www.youtube-nocookie.com/embed/19KHUg7_peQ?start=27840",
          "description": "Tutor Joe's Stanley — Transactions in MySQL Tamil."
        },
        {
          "time": "6:31:57",
          "seconds": 23517,
          "title": "Exp 15a: Triggers in SQL (code io - Tamil)",
          "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0&t=23517s",
          "category": "4. Views, Indexes & Procedural SQL",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0?start=23517"
        },
        {
          "time": "10m 24s",
          "seconds": 0,
          "title": "Exp 15b: PL/SQL Triggers in Tamil",
          "url": "https://www.youtube.com/watch?v=DruwTbUa3_o",
          "embedUrl": "https://www.youtube-nocookie.com/embed/DruwTbUa3_o",
          "category": "4. Views, Indexes & Procedural SQL",
          "description": "Learn Code Today தமிழ் — Triggers Introduction in PL/SQL (10m 24s)."
        }
      ]
    },
    playlists: [
      {
        "title": "DBMS Complete Playlist (English)",
        "url": "https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y",
        "language": "English",
        "channel": "Gate Smashers",
        "videoCount": "Full Playlist",
        "description": "Relational algebra, ER diagrams, normalization (1NF to BCNF), indexing, transactions, and concurrency."
      },
      {
        "title": "SQL & DBMS Full Course (Tamil)",
        "url": "https://www.youtube.com/watch?v=-6KHvE78Fv0",
        "embedUrl": "https://www.youtube-nocookie.com/embed/-6KHvE78Fv0",
        "language": "Tamil",
        "channel": "code io - Tamil",
        "videoCount": "7h 54m Full Course",
        "description": "DDL/DML, constraints, joins, views, indexes, subqueries, window functions, stored procedures, triggers, normalization, and ER diagrams."
      },
      {
        "title": "Complete MySQL Tutorial (Tamil)",
        "url": "https://www.youtube.com/watch?v=19KHUg7_peQ",
        "embedUrl": "https://www.youtube-nocookie.com/embed/19KHUg7_peQ",
        "language": "Tamil",
        "channel": "Tutor Joe's Stanley",
        "videoCount": "9h 34m Full Course",
        "description": "End-to-end MySQL tutorial in Tamil covering DDL/DML, DROP vs DELETE, joins, constraints, commit/rollback, views, triggers, and stored procedures."
      },
      {
        "title": "SQL Master Class for Data Engineers (Tamil)",
        "url": "https://www.youtube.com/watch?v=JtaOmwnR6AM",
        "embedUrl": "https://www.youtube-nocookie.com/embed/JtaOmwnR6AM",
        "language": "Tamil",
        "channel": "Data Engineering",
        "videoCount": "8h 27m Full Course",
        "description": "DDL/DML/TCL/DCL, constraints, keys, window functions, indexing & EXPLAIN ANALYZE, normalization, and ACID in Tamil."
      },
      {
        "title": "Stored Procedures, Functions & Cursors (Tamil)",
        "url": "https://www.youtube.com/watch?v=EGx_7MGWZnE",
        "embedUrl": "https://www.youtube-nocookie.com/embed/EGx_7MGWZnE",
        "language": "Tamil",
        "channel": "Logic First Tamil",
        "videoCount": "1h 26m Intermediate Course",
        "description": "IN/OUT/INOUT parameters, loops, deterministic functions, error handlers, and cursors in MySQL."
      }
    ],
    semester: "Semester 3",
    resources: [
      {
        title: "SQL Complete Curriculum & Relational Query Handbook",
        source: "W3Schools",
        url: "/resources/dbms-sql-guide",
        materialId: "dbms-sql-guide",
        description: "SELECT queries, JOINs, GROUP BY aggregations, and constraint syntax.",
        category: "SQL Queries"
      },
      {
        title: "DBMS Comprehensive Guide — ER Models & Normalization",
        source: "GeeksforGeeks",
        url: "/resources/dbms-normalization-gfg",
        materialId: "dbms-normalization-gfg",
        description: "Relational algebra, ER diagrams, normalization (1NF to BCNF), and concurrency control.",
        category: "Database Systems"
      },
      {
        title: "SQL Joins, Aggregations & Subqueries Guide",
        source: "W3Schools",
        url: "/resources/dbms-w3schools-sql",
        materialId: "dbms-w3schools-sql",
        description: "Multi-table joins, self joins, grouping with aggregations, and window functions.",
        category: "Interactive SQL"
      }
    ]
  },

  {
    id: "c-programming",
    code: "GE3171",
    name: "Programming in C Laboratory",
    shortTitle: "CPL",
    discipline: "Artificial Intelligence & Data Science",
    disciplineSlug: "aids",
    shortDesc: "Comprehensive C laboratory covering formatted I/O, control structures, nested loops, functions, arrays, string manipulations, pointer operations, dynamic memory, structures, and disk file I/O.",
    description: "The Programming in C Virtual Laboratory delivers an interactive GCC/Clang simulation environment covering foundational problem solving: distance calculation, roots of quadratic equations, electric bill calculation, Armstrong number detection, sine series expansion, pyramid patterns, 1D array operations, matrix operations, string manipulations without built-ins, call-by-reference swap, recursive factorial and towers of Hanoi, dynamic memory allocation, student mark sheets using structures, and file copying.",
    institute: "VSB Engineering College, Karur",
    department: "Department of Artificial Intelligence & Data Science",
    difficulty: "Beginner",
    experimentsCount: 15,
    rating: 4.98,
    ratingsCount: 360,
    iconName: "Code2",
    tags: ["C Programming", "GCC Compiler", "Pointers", "Dynamic Memory", "Structures", "Recursion", "File I/O"],
    bannerGradient: "from-cyan-700 via-blue-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0",
    englishVideo: {
      "url": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0",
      "title": "Programming in C Complete English Lecture Suite (GE3171 — 15 Experiments)",
      "description": "Verified English C programming suite combining freeCodeCamp.org's 3h 46m full course (exact chapter timestamps) with focused Neso Academy, Bro Code, and Jenny's Lectures tutorials for call-by-value/reference, recursion, matrix multiplication, strings, dynamic memory (malloc/calloc/realloc/free), structures, and file I/O.",
      "duration": "3h 46m Core Course + 14 Focused Modules (28 Chapters)",
      "channel": "freeCodeCamp.org, Neso Academy, Bro Code & Jenny's Lectures",
      "timestamps": [
        {
          "time": "0:00:00",
          "seconds": 0,
          "title": "Introduction & GCC Workflow Overview",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0",
          "category": "1. Basics & Control Flow",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0",
          "description": "freeCodeCamp.org — C Programming Tutorial for Beginners (3h 46m)."
        },
        {
          "time": "0:20:56",
          "seconds": 1256,
          "title": "Variables & Memory Storage",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=1256s",
          "category": "1. Basics & Control Flow",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=1256",
          "description": "freeCodeCamp.org — Variables, identifiers, and types."
        },
        {
          "time": "0:32:25",
          "seconds": 1945,
          "title": "Data Types & Formatted I/O (printf)",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=1945s",
          "category": "1. Basics & Control Flow",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=1945",
          "description": "freeCodeCamp.org — Primitive C data types."
        },
        {
          "time": "0:45:22",
          "seconds": 2722,
          "title": "Exp 1: Working With Numbers & Math Formulas",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=2722s",
          "category": "1. Basics & Control Flow",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=2722",
          "description": "freeCodeCamp.org — Arithmetic and math.h expressions for distance calculation."
        },
        {
          "time": "1:00:13",
          "seconds": 3613,
          "title": "Getting User Input (scanf & fgets)",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=3613s",
          "category": "1. Basics & Control Flow",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=3613",
          "description": "freeCodeCamp.org — Formatted console input with scanf."
        },
        {
          "time": "1:53:21",
          "seconds": 6801,
          "title": "Exp 2: If Statements & Branching (Temp Conversion)",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=6801s",
          "category": "1. Basics & Control Flow",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=6801",
          "description": "freeCodeCamp.org — Conditional if-else branching."
        },
        {
          "time": "2:14:51",
          "seconds": 8091,
          "title": "Switch Statements & Menu-Driven Programs",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=8091s",
          "category": "1. Basics & Control Flow",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=8091",
          "description": "freeCodeCamp.org — Multi-way switch-case control flow."
        },
        {
          "time": "2:29:43",
          "seconds": 8983,
          "title": "Exp 3: While Loops (Binary Digit Counting)",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=8983s",
          "category": "2. Loops, Arrays & Functions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=8983",
          "description": "freeCodeCamp.org — While loops and digit extraction."
        },
        {
          "time": "2:50:11",
          "seconds": 10211,
          "title": "Exp 4: For Loops (Armstrong Number Check)",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=10211s",
          "category": "2. Loops, Arrays & Functions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=10211",
          "description": "freeCodeCamp.org — Iteration with for loops."
        },
        {
          "time": "1:36:44",
          "seconds": 5804,
          "title": "Functions & Return Statements",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=5804s",
          "category": "2. Loops, Arrays & Functions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=5804",
          "description": "freeCodeCamp.org — Defining and calling C functions."
        },
        {
          "time": "8m 33s",
          "seconds": 0,
          "title": "Exp 5: Call by Value & Call by Reference (Swap)",
          "url": "https://www.youtube.com/watch?v=HEiPxjVR8CU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/HEiPxjVR8CU",
          "category": "2. Loops, Arrays & Functions",
          "description": "Neso Academy — Call By Value & Call By Reference in C (8m 33s)."
        },
        {
          "time": "11m 12s",
          "seconds": 0,
          "title": "Exp 6a: Recursion in C Fundamentals",
          "url": "https://www.youtube.com/watch?v=kepBmgvWNDw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/kepBmgvWNDw",
          "category": "2. Loops, Arrays & Functions",
          "description": "Neso Academy — Recursion in C (11m 12s)."
        },
        {
          "time": "6m 55s",
          "seconds": 0,
          "title": "Exp 6b: Recursive Fibonacci Series Program in C",
          "url": "https://www.youtube.com/watch?v=-c2Y4qc9t_o",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-c2Y4qc9t_o",
          "category": "2. Loops, Arrays & Functions",
          "description": "Ekeeda — Program to generate the n Fibonacci numbers using recursion (6m 55s)."
        },
        {
          "time": "2:59:05",
          "seconds": 10745,
          "title": "2D Arrays & Nested Loops",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=10745s",
          "category": "3. Arrays, Matrices & Strings",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=10745",
          "description": "freeCodeCamp.org — Declaring and traversing 2D arrays."
        },
        {
          "time": "6m 29s",
          "seconds": 0,
          "title": "Exp 7: Matrix Multiplication in C",
          "url": "https://www.youtube.com/watch?v=aAFP5wsmH2k",
          "embedUrl": "https://www.youtube-nocookie.com/embed/aAFP5wsmH2k",
          "category": "3. Arrays, Matrices & Strings",
          "description": "Neso Academy — C Program for Matrix Multiplication Part 1 (6m 29s)."
        },
        {
          "time": "1:26:29",
          "seconds": 5189,
          "title": "Exp 8: 1D Arrays (Min, Max, Swap & Duplicates)",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=5189s",
          "category": "3. Arrays, Matrices & Strings",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=5189",
          "description": "freeCodeCamp.org — 1D array indexing and traversal."
        },
        {
          "time": "4m 04s",
          "seconds": 0,
          "title": "Exp 9: Strings & String Literals in C",
          "url": "https://www.youtube.com/watch?v=IlqiTmcK1Eg",
          "embedUrl": "https://www.youtube-nocookie.com/embed/IlqiTmcK1Eg",
          "category": "3. Arrays, Matrices & Strings",
          "description": "Neso Academy — Basics of String Literals (4m 04s)."
        },
        {
          "time": "3:17:20",
          "seconds": 11840,
          "title": "Pointers & Memory Addresses",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=11840s",
          "category": "4. Pointers & Dynamic Memory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=11840",
          "description": "freeCodeCamp.org — Pointer variables and address-of operator."
        },
        {
          "time": "3:27:41",
          "seconds": 12461,
          "title": "Dereferencing Pointers",
          "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0&t=12461s",
          "category": "4. Pointers & Dynamic Memory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KJgsSFOSQv0?start=12461",
          "description": "freeCodeCamp.org — Dereferencing pointers safely."
        },
        {
          "time": "8m 29s",
          "seconds": 0,
          "title": "Exp 10a: Dynamic Memory Allocation — malloc()",
          "url": "https://www.youtube.com/watch?v=Vch7_YeGKH4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Vch7_YeGKH4",
          "category": "4. Pointers & Dynamic Memory",
          "description": "Neso Academy — Dynamic Memory Allocation using malloc() (8m 29s)."
        },
        {
          "time": "2m 05s",
          "seconds": 0,
          "title": "Exp 10b: Dynamic Memory Allocation — calloc()",
          "url": "https://www.youtube.com/watch?v=8q0jLDun0_0",
          "embedUrl": "https://www.youtube-nocookie.com/embed/8q0jLDun0_0",
          "category": "4. Pointers & Dynamic Memory",
          "description": "Neso Academy — Dynamic Memory Allocation using calloc() (2m 05s)."
        },
        {
          "time": "4m 52s",
          "seconds": 0,
          "title": "Exp 10c: Dynamic Memory Allocation — realloc()",
          "url": "https://www.youtube.com/watch?v=j1jo8QQT7zw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/j1jo8QQT7zw",
          "category": "4. Pointers & Dynamic Memory",
          "description": "Neso Academy — Dynamic Memory Allocation using realloc() (4m 52s)."
        },
        {
          "time": "12m 14s",
          "seconds": 0,
          "title": "Exp 11: Structures in C (Student Records)",
          "url": "https://www.youtube.com/watch?v=e9OXqEPF-5M",
          "embedUrl": "https://www.youtube-nocookie.com/embed/e9OXqEPF-5M",
          "category": "5. Structures & File Handling",
          "description": "Bro Code — Structs in C are easy! (12m 14s)."
        },
        {
          "time": "7m 10s",
          "seconds": 0,
          "title": "Exp 12: Structures and Functions (Age Calculator)",
          "url": "https://www.youtube.com/watch?v=16P51olKuzk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/16P51olKuzk",
          "category": "5. Structures & File Handling",
          "description": "Neso Academy — Structures and Functions Part 1 (7m 10s)."
        },
        {
          "time": "26m 02s",
          "seconds": 0,
          "title": "Exp 13: File Handling — Writing to a File",
          "url": "https://www.youtube.com/watch?v=HHJpXRyNh-k",
          "embedUrl": "https://www.youtube-nocookie.com/embed/HHJpXRyNh-k",
          "category": "5. Structures & File Handling",
          "description": "Jenny's Lectures CS IT — C_121 File Handling in C Part 3 (26m 02s)."
        },
        {
          "time": "23m 50s",
          "seconds": 0,
          "title": "Exp 14: File Handling — Reading from a File",
          "url": "https://www.youtube.com/watch?v=YYLpsfe9LQ4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/YYLpsfe9LQ4",
          "category": "5. Structures & File Handling",
          "description": "Jenny's Lectures CS IT — C_122 File Handling in C Part 4 (23m 50s)."
        },
        {
          "time": "4m 19s",
          "seconds": 0,
          "title": "Exp 15a: C Writing Files Quick Walkthrough",
          "url": "https://www.youtube.com/watch?v=UqB4EgUxapM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/UqB4EgUxapM",
          "category": "5. Structures & File Handling",
          "description": "Bro Code — C writing files (4m 19s)."
        },
        {
          "time": "4m 33s",
          "seconds": 0,
          "title": "Exp 15b: C Reading Files Quick Walkthrough",
          "url": "https://www.youtube.com/watch?v=Hzg3kCHJcxI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Hzg3kCHJcxI",
          "category": "5. Structures & File Handling",
          "description": "Bro Code — C reading files (4m 33s)."
        }
      ]
    },
    tamilVideo: {
      "url": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc",
      "title": "C Programming Complete Course in Tamil (6h 30m — code io - Tamil)",
      "description": "Complete 6h 30m C programming course in Tamil by code io - Tamil covering data types, operators, scanf, conditionals, switch, loops, Armstrong/palindrome/prime numbers, arrays, strings, 2D matrix operations, functions, recursion, pointers, call by value & reference, structures, unions, file handling, and dynamic memory allocation.",
      "duration": "6h 30m 19s (28 Verified Chapters)",
      "channel": "code io - Tamil",
      "timestamps": [
        {
          "time": "0:00:00",
          "seconds": 0,
          "title": "Introduction",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc",
          "category": "1. Basics & Operators",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc"
        },
        {
          "time": "0:13:06",
          "seconds": 786,
          "title": "int & float Data Types",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=786s",
          "category": "1. Basics & Operators",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=786"
        },
        {
          "time": "0:22:50",
          "seconds": 1370,
          "title": "char & double Data Types",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=1370s",
          "category": "1. Basics & Operators",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=1370"
        },
        {
          "time": "0:29:54",
          "seconds": 1794,
          "title": "Arithmetic Operators (I)",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=1794s",
          "category": "1. Basics & Operators",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=1794"
        },
        {
          "time": "0:50:16",
          "seconds": 3016,
          "title": "Relational & Logical Operators",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=3016s",
          "category": "1. Basics & Operators",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=3016"
        },
        {
          "time": "1:06:11",
          "seconds": 3971,
          "title": "scanf & User Input",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=3971s",
          "category": "1. Basics & Operators",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=3971"
        },
        {
          "time": "1:13:28",
          "seconds": 4408,
          "title": "if-else Conditional Statements",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=4408s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=4408"
        },
        {
          "time": "2:03:49",
          "seconds": 7429,
          "title": "Calculator App",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=7429s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=7429"
        },
        {
          "time": "2:14:57",
          "seconds": 8097,
          "title": "Switch Case",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=8097s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=8097"
        },
        {
          "time": "2:25:37",
          "seconds": 8737,
          "title": "For Loop",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=8737s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=8737"
        },
        {
          "time": "2:39:26",
          "seconds": 9566,
          "title": "While Loop",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=9566s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=9566"
        },
        {
          "time": "2:52:49",
          "seconds": 10369,
          "title": "do-while Loop",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=10369s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=10369"
        },
        {
          "time": "3:00:26",
          "seconds": 10826,
          "title": "Sum of the Digits",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=10826s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=10826"
        },
        {
          "time": "3:18:13",
          "seconds": 11893,
          "title": "Armstrong Number",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=11893s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=11893"
        },
        {
          "time": "3:27:07",
          "seconds": 12427,
          "title": "Prime Number",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=12427s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=12427"
        },
        {
          "time": "3:50:13",
          "seconds": 13813,
          "title": "Arrays",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=13813s",
          "category": "3. Arrays, Strings & Matrices",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=13813"
        },
        {
          "time": "4:19:27",
          "seconds": 15567,
          "title": "Maximum and Minimum Elements",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=15567s",
          "category": "3. Arrays, Strings & Matrices",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=15567"
        },
        {
          "time": "4:26:16",
          "seconds": 15976,
          "title": "Strings in C",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=15976s",
          "category": "3. Arrays, Strings & Matrices",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=15976"
        },
        {
          "time": "4:38:59",
          "seconds": 16739,
          "title": "2D Arrays",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=16739s",
          "category": "3. Arrays, Strings & Matrices",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=16739"
        },
        {
          "time": "4:48:39",
          "seconds": 17319,
          "title": "Addition of Matrix & Transpose",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=17319s",
          "category": "3. Arrays, Strings & Matrices",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=17319"
        },
        {
          "time": "4:57:13",
          "seconds": 17833,
          "title": "Functions & Applications",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=17833s",
          "category": "4. Functions, Recursion & Pointers",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=17833"
        },
        {
          "time": "5:14:28",
          "seconds": 18868,
          "title": "Recursion",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=18868s",
          "category": "4. Functions, Recursion & Pointers",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=18868"
        },
        {
          "time": "5:23:49",
          "seconds": 19429,
          "title": "Pointers",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=19429s",
          "category": "4. Functions, Recursion & Pointers",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=19429"
        },
        {
          "time": "5:31:44",
          "seconds": 19904,
          "title": "Call by Value & Call by Reference",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=19904s",
          "category": "4. Functions, Recursion & Pointers",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=19904"
        },
        {
          "time": "5:40:07",
          "seconds": 20407,
          "title": "Structures & Unions",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=20407s",
          "category": "5. Structs, Files & Dynamic Memory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=20407"
        },
        {
          "time": "5:54:56",
          "seconds": 21296,
          "title": "File Handling (I)",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=21296s",
          "category": "5. Structs, Files & Dynamic Memory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=21296"
        },
        {
          "time": "6:11:26",
          "seconds": 22286,
          "title": "File Handling (II)",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=22286s",
          "category": "5. Structs, Files & Dynamic Memory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=22286"
        },
        {
          "time": "6:19:37",
          "seconds": 22777,
          "title": "Dynamic Memory Allocation",
          "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc&t=22777s",
          "category": "5. Structs, Files & Dynamic Memory",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc?start=22777"
        }
      ]
    },
    playlists: [
      {
        "title": "C Programming Complete Course (English)",
        "url": "https://www.youtube.com/playlist?list=PLBlnK6fEyqRggZZgYpPMUxdY1CYkZtARR",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLBlnK6fEyqRggZZgYpPMUxdY1CYkZtARR",
        "language": "English",
        "channel": "Neso Academy",
        "videoCount": "Full Playlist",
        "description": "Structured C programming playlist covering fundamentals, functions, recursion, arrays, pointers, structures, dynamic memory, and file I/O."
      },
      {
        "title": "C Programming Complete Course (Tamil)",
        "url": "https://www.youtube.com/watch?v=fmSnLiAv-zc",
        "embedUrl": "https://www.youtube-nocookie.com/embed/fmSnLiAv-zc",
        "language": "Tamil",
        "channel": "code io - Tamil",
        "videoCount": "6h 30m Full Course",
        "description": "Complete beginner-to-advanced C course in Tamil including arrays, 2D matrices, strings, recursion, pointers, structs, file handling, and dynamic memory."
      },
      {
        "title": "Learn C Programming in Tamil Playlist",
        "url": "https://www.youtube.com/playlist?list=PLYM2_EX_xVvU7N5Lcp1SjKnGN5e6riUoj",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLYM2_EX_xVvU7N5Lcp1SjKnGN5e6riUoj",
        "language": "Tamil",
        "channel": "Logic First Tamil",
        "videoCount": "Full Playlist",
        "description": "Episode-by-episode C programming playlist in Tamil from Logic First Tamil."
      },
      {
        "title": "C Programming Complete Course 2023 (Tamil)",
        "url": "https://www.youtube.com/watch?v=JAy56OH58Y4",
        "embedUrl": "https://www.youtube-nocookie.com/embed/JAy56OH58Y4",
        "language": "Tamil",
        "channel": "Logic First Tamil",
        "videoCount": "5h 24m Full Course",
        "description": "Alternative single-video C programming complete course in Tamil."
      }
    ],
    semester: "Semester 1",
    resources: [
      {
        title: "C Programming Language Complete Academic Tutorial",
        source: "GeeksforGeeks",
        url: "/resources/c-programming-guide",
        materialId: "c-programming-guide",
        description: "Comprehensive guide covering C fundamentals, pointers, dynamic memory, structures, and file streams.",
        category: "C Basics"
      },
      {
        title: "C Pointers & Dynamic Memory Allocation (malloc, free)",
        source: "GeeksforGeeks",
        url: "/resources/c-pointers-gfg",
        materialId: "c-pointers-gfg",
        description: "Heap allocation, pointer arithmetic, double pointers, and memory leak prevention.",
        category: "Memory Management"
      },
      {
        title: "W3Schools C Programming Syntax & Memory Models",
        source: "W3Schools",
        url: "/resources/c-programming-w3schools",
        materialId: "c-programming-w3schools",
        description: "Hands-on browser-based C syntax practice, structs, unions, and file I/O operations.",
        category: "Interactive Practice"
      }
    ]
  },

  {
    id: "python-programming",
    code: "GE3271",
    name: "Python Programming Laboratory",
    shortTitle: "PPL",
    discipline: "Artificial Intelligence & Data Science",
    disciplineSlug: "aids",
    shortDesc: "Explore dynamic typing, loops, lambdas, extended string slicing, lists/tuples/dicts, OOP classes, custom exceptions, and file handling.",
    description: "Interactive Python Programming Virtual Laboratory exploring dynamic type models, conditionals and loops, function parameter packing (*args, **kwargs) and lambdas, string slicing and regex, built-in collections (Lists, Tuples, Sets, Dictionaries), list/dict comprehensions, object-oriented class hierarchies and dunder methods, custom exception handlers, and CSV/file context managers.",
    institute: "VSB Engineering College, Karur",
    department: "Department of Artificial Intelligence & Data Science",
    difficulty: "Beginner",
    experimentsCount: 10,
    rating: 4.96,
    ratingsCount: 380,
    iconName: "Code2",
    tags: ["Python", "OOP", "List Comprehensions", "Lambdas", "File I/O", "Exceptions", "Dictionaries"],
    bannerGradient: "from-emerald-700 via-teal-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/rfscVS0vtbw",
    englishVideo: {
      "url": "https://www.youtube-nocookie.com/embed/rfscVS0vtbw",
      "title": "Python Programming Complete English Lecture Suite (GE3271 — 10 Experiments)",
      "description": "Verified English Python suite combining freeCodeCamp.org's 4h 26m full course with Corey Schafer's focused per-topic tutorials covering loops, functions, strings, comprehensions, lists/tuples/sets, dictionaries, OOP, inheritance, exception handling, and file objects.",
      "duration": "4h 26m Core Course + 11 Corey Schafer Modules (12 Chapters)",
      "channel": "freeCodeCamp.org & Corey Schafer",
      "timestamps": [
        {
          "time": "0:15:06",
          "seconds": 906,
          "title": "Exp 1: Variables, Dynamic Typing & Data Types",
          "url": "https://www.youtube.com/watch?v=rfscVS0vtbw&t=906s",
          "category": "1. Basics & Control Flow",
          "embedUrl": "https://www.youtube-nocookie.com/embed/rfscVS0vtbw?start=906",
          "description": "freeCodeCamp.org — Variables & Data Types (from 4h 26m course)."
        },
        {
          "time": "10m 14s",
          "seconds": 0,
          "title": "Exp 2: Loops and Iterations — For/While",
          "url": "https://www.youtube.com/watch?v=6iF8Xb7Z3wQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/6iF8Xb7Z3wQ",
          "category": "1. Basics & Control Flow",
          "description": "Corey Schafer — Python Tutorial for Beginners 7: Loops and Iterations (10m 14s)."
        },
        {
          "time": "21m 47s",
          "seconds": 0,
          "title": "Exp 3: Functions, Parameters & *args/**kwargs",
          "url": "https://www.youtube.com/watch?v=9Os0o3wzS_I",
          "embedUrl": "https://www.youtube-nocookie.com/embed/9Os0o3wzS_I",
          "category": "2. Functions & Sequences",
          "description": "Corey Schafer — Python Tutorial for Beginners 8: Functions (21m 47s)."
        },
        {
          "time": "21m 11s",
          "seconds": 0,
          "title": "Exp 4: Strings & Slicing Operations",
          "url": "https://www.youtube.com/watch?v=k9TUPpGqYTo",
          "embedUrl": "https://www.youtube-nocookie.com/embed/k9TUPpGqYTo",
          "category": "2. Functions & Sequences",
          "description": "Corey Schafer — Python Tutorial for Beginners 2: Strings (21m 11s)."
        },
        {
          "time": "18m 29s",
          "seconds": 0,
          "title": "Exp 5: List, Dict & Set Comprehensions",
          "url": "https://www.youtube.com/watch?v=3dt4OGnU5sM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/3dt4OGnU5sM",
          "category": "2. Functions & Sequences",
          "description": "Corey Schafer — Python Tutorial: Comprehensions (18m 29s)."
        },
        {
          "time": "29m 04s",
          "seconds": 0,
          "title": "Exp 6: Lists, Tuples, and Sets",
          "url": "https://www.youtube.com/watch?v=W8KRzm-HUcc",
          "embedUrl": "https://www.youtube-nocookie.com/embed/W8KRzm-HUcc",
          "category": "2. Functions & Sequences",
          "description": "Corey Schafer — Python Tutorial for Beginners 4: Lists, Tuples, and Sets (29m 04s)."
        },
        {
          "time": "9m 59s",
          "seconds": 0,
          "title": "Exp 7a: Dictionaries — Key-Value Pairs",
          "url": "https://www.youtube.com/watch?v=daefaLgNkw0",
          "embedUrl": "https://www.youtube-nocookie.com/embed/daefaLgNkw0",
          "category": "2. Functions & Sequences",
          "description": "Corey Schafer — Python Tutorial for Beginners 5: Dictionaries (9m 59s)."
        },
        {
          "time": "12m 07s",
          "seconds": 0,
          "title": "Exp 7b: Sorting Lists, Tuples & Objects by Key",
          "url": "https://www.youtube.com/watch?v=D3JvDWO-BY4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/D3JvDWO-BY4",
          "category": "2. Functions & Sequences",
          "description": "Corey Schafer — Sorting Lists, Tuples, and Objects (12m 07s)."
        },
        {
          "time": "15m 24s",
          "seconds": 0,
          "title": "Exp 8a: OOP Classes and Instances (__init__)",
          "url": "https://www.youtube.com/watch?v=ZDa-Z5JzLYM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/ZDa-Z5JzLYM",
          "category": "3. OOP, Exceptions & Files",
          "description": "Corey Schafer — Python OOP Tutorial 1: Classes and Instances (15m 24s)."
        },
        {
          "time": "19m 40s",
          "seconds": 0,
          "title": "Exp 8b: Inheritance & super() Subclasses",
          "url": "https://www.youtube.com/watch?v=RSl87lqOXDE",
          "embedUrl": "https://www.youtube-nocookie.com/embed/RSl87lqOXDE",
          "category": "3. OOP, Exceptions & Files",
          "description": "Corey Schafer — Python OOP Tutorial 4: Inheritance (19m 40s)."
        },
        {
          "time": "10m 34s",
          "seconds": 0,
          "title": "Exp 9: Exception Handling (try/except/else/finally)",
          "url": "https://www.youtube.com/watch?v=NIWwJbo-9_8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/NIWwJbo-9_8",
          "category": "3. OOP, Exceptions & Files",
          "description": "Corey Schafer — Using Try/Except Blocks for Error Handling (10m 34s)."
        },
        {
          "time": "24m 33s",
          "seconds": 0,
          "title": "Exp 10: File Objects & Context Managers (with open)",
          "url": "https://www.youtube.com/watch?v=Uh2ebFW8OYM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Uh2ebFW8OYM",
          "category": "3. OOP, Exceptions & Files",
          "description": "Corey Schafer — File Objects: Reading and Writing to Files (24m 33s)."
        }
      ]
    },
    tamilVideo: {
      "url": "https://www.youtube-nocookie.com/embed/BiDOehqG68g",
      "title": "Python Complete Course in Tamil (9h 23m — Logic First Tamil)",
      "description": "Full 9h 23m Python programming course in Tamil by Logic First Tamil covering dynamic variables, strings & slicing, operators, conditionals, loops, lists, tuples, dictionaries, sets, functions, *args, recursion, lambda, map/filter/reduce, comprehensions, OOP, inheritance, super(), exceptions, and file I/O.",
      "duration": "9h 23m 25s (27 Verified Chapters)",
      "channel": "Logic First Tamil",
      "timestamps": [
        {
          "time": "0:00:00",
          "seconds": 0,
          "title": "Introduction & Setup",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g",
          "category": "1. Language Basics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g"
        },
        {
          "time": "0:16:52",
          "seconds": 1012,
          "title": "Variables & Dynamic Typing",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=1012s",
          "category": "1. Language Basics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=1012"
        },
        {
          "time": "0:25:52",
          "seconds": 1552,
          "title": "String Handling",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=1552s",
          "category": "1. Language Basics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=1552"
        },
        {
          "time": "0:44:58",
          "seconds": 2698,
          "title": "Type Casting & User Input",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=2698s",
          "category": "1. Language Basics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=2698"
        },
        {
          "time": "0:58:48",
          "seconds": 3528,
          "title": "Math Operations & Operators",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=3528s",
          "category": "1. Language Basics",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=3528"
        },
        {
          "time": "1:11:01",
          "seconds": 4261,
          "title": "If Else & Relational Operators",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=4261s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=4261"
        },
        {
          "time": "2:07:32",
          "seconds": 7652,
          "title": "While Loop",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=7652s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=7652"
        },
        {
          "time": "2:16:55",
          "seconds": 8215,
          "title": "For Loop",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=8215s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=8215"
        },
        {
          "time": "2:38:46",
          "seconds": 9526,
          "title": "Break, Continue, Pass",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=9526s",
          "category": "2. Control Flow & Loops",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=9526"
        },
        {
          "time": "1:46:22",
          "seconds": 6382,
          "title": "String Slicing",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=6382s",
          "category": "3. Data Structures & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=6382"
        },
        {
          "time": "2:48:04",
          "seconds": 10084,
          "title": "Split and Join",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=10084s",
          "category": "3. Data Structures & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=10084"
        },
        {
          "time": "1:55:37",
          "seconds": 6937,
          "title": "Lists",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=6937s",
          "category": "3. Data Structures & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=6937"
        },
        {
          "time": "2:49:58",
          "seconds": 10198,
          "title": "2D Lists & Copying Lists",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=10198s",
          "category": "3. Data Structures & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=10198"
        },
        {
          "time": "2:59:42",
          "seconds": 10782,
          "title": "Tuples",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=10782s",
          "category": "3. Data Structures & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=10782"
        },
        {
          "time": "3:03:42",
          "seconds": 11022,
          "title": "Dictionary",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=11022s",
          "category": "3. Data Structures & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=11022"
        },
        {
          "time": "3:14:47",
          "seconds": 11687,
          "title": "Set Operations",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=11687s",
          "category": "3. Data Structures & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=11687"
        },
        {
          "time": "3:17:17",
          "seconds": 11837,
          "title": "String Formatting",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=11837s",
          "category": "3. Data Structures & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=11837"
        },
        {
          "time": "3:26:09",
          "seconds": 12369,
          "title": "Functions & Variable Length Arguments",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=12369s",
          "category": "4. Functions, Lambdas & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=12369"
        },
        {
          "time": "4:02:32",
          "seconds": 14552,
          "title": "Recursion",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=14552s",
          "category": "4. Functions, Lambdas & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=14552"
        },
        {
          "time": "5:59:12",
          "seconds": 21552,
          "title": "Lambda Functions & Sorting with Key",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=21552s",
          "category": "4. Functions, Lambdas & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=21552"
        },
        {
          "time": "6:12:59",
          "seconds": 22379,
          "title": "Map, Filter, Reduce",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=22379s",
          "category": "4. Functions, Lambdas & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=22379"
        },
        {
          "time": "6:25:37",
          "seconds": 23137,
          "title": "List Comprehension",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=23137s",
          "category": "4. Functions, Lambdas & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=23137"
        },
        {
          "time": "6:31:40",
          "seconds": 23500,
          "title": "Dictionary Comprehension",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=23500s",
          "category": "4. Functions, Lambdas & Comprehensions",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=23500"
        },
        {
          "time": "4:16:38",
          "seconds": 15398,
          "title": "Exception Handling",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=15398s",
          "category": "5. Exceptions, Files & OOP",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=15398"
        },
        {
          "time": "4:25:42",
          "seconds": 15942,
          "title": "Files & Context Handling",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=15942s",
          "category": "5. Exceptions, Files & OOP",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=15942"
        },
        {
          "time": "4:35:12",
          "seconds": 16512,
          "title": "OOP: Creating Classes and Objects",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=16512s",
          "category": "5. Exceptions, Files & OOP",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=16512"
        },
        {
          "time": "4:49:43",
          "seconds": 17383,
          "title": "Inheritance, Method Overriding & super()",
          "url": "https://www.youtube.com/watch?v=BiDOehqG68g&t=17383s",
          "category": "5. Exceptions, Files & OOP",
          "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g?start=17383"
        }
      ]
    },
    playlists: [
      {
        "title": "Python Programming Complete Tutorial Series (English)",
        "url": "https://www.youtube.com/playlist?list=PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU",
        "language": "English",
        "channel": "Corey Schafer",
        "videoCount": "Full Playlist",
        "description": "Comprehensive Python series covering basics, strings, lists/tuples/sets, dicts, loops, functions, comprehensions, OOP, exceptions, and file I/O."
      },
      {
        "title": "Learn Python Complete Course (Tamil)",
        "url": "https://www.youtube.com/watch?v=BiDOehqG68g",
        "embedUrl": "https://www.youtube-nocookie.com/embed/BiDOehqG68g",
        "language": "Tamil",
        "channel": "Logic First Tamil",
        "videoCount": "9h 23m Full Course",
        "description": "Complete Python course in Tamil including slicing, collections, lambda, map/filter, comprehensions, OOP, exceptions, and file handling."
      },
      {
        "title": "Master Python in 10 Hours (Tamil)",
        "url": "https://www.youtube.com/watch?v=dHzYLjfr-uY",
        "embedUrl": "https://www.youtube-nocookie.com/embed/dHzYLjfr-uY",
        "language": "Tamil",
        "channel": "code io - Tamil",
        "videoCount": "10h 48m Full Course",
        "description": "Comprehensive Python bootcamp in Tamil covering syntax, data structures, functions, recursion, OOP, and file handling."
      },
      {
        "title": "Python Full Course for Beginners (Tamil)",
        "url": "https://www.youtube.com/watch?v=m67-bOpOoPU",
        "embedUrl": "https://www.youtube-nocookie.com/embed/m67-bOpOoPU",
        "language": "Tamil",
        "channel": "Error Makes Clever",
        "videoCount": "9h 38m Full Course",
        "description": "Beginner-friendly full Python course in Tamil with worked examples, OOP, exceptions, and file handling."
      }
    ],
    semester: "Semester 2",
    resources: [
      {
        title: "Python Core Programming, Data Types & Control Structures",
        source: "GeeksforGeeks",
        url: "/resources/python-basics-gfg",
        materialId: "python-basics-gfg",
        description: "Core syntax, data structures, list comprehensions, generators, and exception handling.",
        category: "Python Basics"
      },
      {
        title: "Python OOP, Classes, Inheritance & Dunder Methods",
        source: "GeeksforGeeks",
        url: "/resources/python-oop-gfg",
        materialId: "python-oop-gfg",
        description: "Classes, instances, method resolution order (MRO), operator overloading, and context managers.",
        category: "Python OOP"
      },
      {
        title: "Python Programming Comprehensive Core Curriculum",
        source: "W3Schools",
        url: "/resources/python-w3schools",
        materialId: "python-w3schools",
        description: "Built-in collections (Lists, Tuples, Sets, Dicts), slicing, lambda functions, and file I/O.",
        category: "Interactive Python"
      }
    ]
  },

  {
    id: "artificial-intelligence",
    code: "AI1-IIITH",
    name: "Artificial Intelligence I",
    shortTitle: "AI1",
    discipline: "Computer Science and Engineering",
    disciplineSlug: "cse",
    shortDesc: "Master Policy Iteration, Value Iteration, Q-Learning, AI Depth First Search, Greedy Best First Search, Minimax Search, and Bayesian Networks in dynamic environments.",
    description: "In Artificial Intelligence I Virtual Lab, students will gain a comprehensive understanding of foundational and advanced Artificial Intelligence concepts through hands-on experimentation and simulation. This lab emphasizes key areas such as search algorithms, probabilistic reasoning, and reinforcement learning, enabling learners to explore how AI techniques operate and interact in dynamic environments. By visualizing processes like Depth First Search, Bayesian Networks, and Q-Learning, students develop a deeper appreciation for the intricacies of AI methodologies and their practical applications. A critical lab component involves studying decision-making algorithms and probabilistic models to understand how data, learning, and logic converge in solving real-world problems. This lab provides a robust foundation in Artificial Intelligence through an interactive and structured approach, empowering students to excel in academic research in AI domains.",
    institute: "IIIT Hyderabad / Participating in Virtual Labs (MoE)",
    department: "Computer Science and Engineering",
    difficulty: "Advanced",
    experimentsCount: 8,
    rating: 4.96,
    ratingsCount: 425,
    iconName: "Bot",
    tags: ["Policy Iteration", "Value Iteration", "Q-Learning", "DFS", "Minimax", "Bayesian Networks"],
    bannerGradient: "from-purple-700 via-indigo-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/5NgNicANyqM",
    englishVideo: {
      "url": "https://www.youtube-nocookie.com/embed/5NgNicANyqM",
      "title": "Harvard CS50's Artificial Intelligence with Python & AI I Lab Tutorials (English)",
      "description": "Full CS50 AI university course paired with dedicated topic walkthroughs for DFS, Greedy Best-First Search, A* Search, Minimax & Alpha-Beta Pruning, N-Queens CSP Backtracking, Forward/Backward Chaining, Bayesian Networks (construction & Variable Elimination), MDP Policy/Value Iteration, and Q-Learning.",
      "duration": "11h 51m (CS50 AI Full Course) + 11 Topic Deep-Dives",
      "channel": "freeCodeCamp.org & AI Educators",
      "timestamps": [
        {
          "time": "00:02:26",
          "seconds": 146,
          "title": "CS50 AI: Search (DFS, BFS, Greedy, A*, Minimax)",
          "url": "https://www.youtube.com/watch?v=5NgNicANyqM&t=146s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/5NgNicANyqM?start=146",
          "category": "1. State Space Search",
          "description": "Uninformed and informed search, heuristics, and adversarial game search in Python."
        },
        {
          "time": "Exp 1",
          "seconds": 0,
          "title": "Depth First Search (DFS) Algorithm",
          "url": "https://www.youtube.com/watch?v=7fujbpJ0LB4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/7fujbpJ0LB4",
          "category": "1. State Space Search",
          "description": "Depth-first graph traversal with stack/recursion and visited-set cycle checks (WilliamFiset)."
        },
        {
          "time": "Exp 2",
          "seconds": 0,
          "title": "Greedy Best-First Search Solved Example",
          "url": "https://www.youtube.com/watch?v=GVvN0ikNekw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/GVvN0ikNekw",
          "category": "1. State Space Search",
          "description": "Informed heuristic expansion f(n) = h(n) worked step-by-step (Mahesh Huddar)."
        },
        {
          "time": "Exp 3",
          "seconds": 0,
          "title": "A* Search Algorithm & Heuristic Example",
          "url": "https://www.youtube.com/watch?v=PzEWHH2v3TE",
          "embedUrl": "https://www.youtube-nocookie.com/embed/PzEWHH2v3TE",
          "category": "1. State Space Search",
          "description": "A* evaluation f(n) = g(n) + h(n) with worked informed search trace (Education 4u)."
        },
        {
          "time": "Exp 4",
          "seconds": 0,
          "title": "Minimax Algorithm & Alpha-Beta Pruning",
          "url": "https://www.youtube.com/watch?v=l-hh51ncgDI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/l-hh51ncgDI",
          "category": "2. Adversarial Search",
          "description": "Two-player zero-sum game trees and alpha-beta branch pruning optimization (Sebastian Lague)."
        },
        {
          "time": "Exp 5",
          "seconds": 0,
          "title": "N-Queens Backtracking & CSP",
          "url": "https://www.youtube.com/watch?v=xFv_Hl4B83A",
          "embedUrl": "https://www.youtube-nocookie.com/embed/xFv_Hl4B83A",
          "category": "3. CSP & Knowledge Inference",
          "description": "Constraint satisfaction problem solving with recursive backtracking (Abdul Bari)."
        },
        {
          "time": "01:51:55",
          "seconds": 6715,
          "title": "CS50 AI: Knowledge & Propositional Logic",
          "url": "https://www.youtube.com/watch?v=5NgNicANyqM&t=6715s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/5NgNicANyqM?start=6715",
          "category": "3. CSP & Knowledge Inference",
          "description": "Propositional logic, knowledge bases, model checking, and resolution inference."
        },
        {
          "time": "Exp 6",
          "seconds": 0,
          "title": "Forward & Backward Chaining in AI",
          "url": "https://www.youtube.com/watch?v=FRpWxaivJ3k",
          "embedUrl": "https://www.youtube-nocookie.com/embed/FRpWxaivJ3k",
          "category": "3. CSP & Knowledge Inference",
          "description": "Data-driven forward chaining vs goal-driven backward chaining rule engines (Simplilearn)."
        },
        {
          "time": "Exp 7",
          "seconds": 0,
          "title": "First-Order Logic Forward & Backward Chaining",
          "url": "https://www.youtube.com/watch?v=2UJV1nmjNGw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/2UJV1nmjNGw",
          "category": "3. CSP & Knowledge Inference",
          "description": "Solved example of forward and backward chaining in predicate logic (Mahesh Huddar)."
        },
        {
          "time": "03:39:39",
          "seconds": 13179,
          "title": "CS50 AI: Uncertainty & Bayesian Networks",
          "url": "https://www.youtube.com/watch?v=5NgNicANyqM&t=13179s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/5NgNicANyqM?start=13179",
          "category": "4. Probabilistic Reasoning",
          "description": "Conditional probability, Bayes' rule, Bayesian networks, sampling, and Markov models."
        },
        {
          "time": "Exp 8",
          "seconds": 0,
          "title": "Bayesian Belief Network Construction (Burglar Alarm)",
          "url": "https://www.youtube.com/watch?v=hEZjPZ-Ze0A",
          "embedUrl": "https://www.youtube-nocookie.com/embed/hEZjPZ-Ze0A",
          "category": "4. Probabilistic Reasoning",
          "description": "Building DAG topology and Conditional Probability Tables for Burglar Alarm BBN (Mahesh Huddar)."
        },
        {
          "time": "Exp 9",
          "seconds": 0,
          "title": "Bayesian Network Inference using Variable Elimination",
          "url": "https://www.youtube.com/watch?v=dkeUDOzoC30",
          "embedUrl": "https://www.youtube-nocookie.com/embed/dkeUDOzoC30",
          "category": "4. Probabilistic Reasoning",
          "description": "Exact inference in Bayes' nets via factor multiplication and variable elimination (NPTEL IIT Delhi)."
        },
        {
          "time": "05:34:08",
          "seconds": 20048,
          "title": "CS50 AI: Optimization & Constraint Satisfaction",
          "url": "https://www.youtube.com/watch?v=5NgNicANyqM&t=20048s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/5NgNicANyqM?start=20048",
          "category": "5. Optimization & RL",
          "description": "Local search, linear programming, and constraint satisfaction algorithms."
        },
        {
          "time": "07:18:52",
          "seconds": 26332,
          "title": "CS50 AI: Learning (Supervised & Reinforcement Learning)",
          "url": "https://www.youtube.com/watch?v=5NgNicANyqM&t=26332s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/5NgNicANyqM?start=26332",
          "category": "5. Optimization & RL",
          "description": "Introduction to reinforcement learning, Markov decision processes, and Q-learning."
        },
        {
          "time": "Exp 10",
          "seconds": 0,
          "title": "MDP: Policy Iteration, Value Iteration & Dynamic Programming",
          "url": "https://www.youtube.com/watch?v=sJIFUTITfBc",
          "embedUrl": "https://www.youtube-nocookie.com/embed/sJIFUTITfBc",
          "category": "5. Optimization & RL",
          "description": "Model-based RL covering Bellman updates, policy iteration, and value iteration (Steve Brunton)."
        },
        {
          "time": "Exp 11",
          "seconds": 0,
          "title": "Value Iteration & Q-Learning in Gridworld",
          "url": "https://www.youtube.com/watch?v=gDbkart1LLg",
          "embedUrl": "https://www.youtube-nocookie.com/embed/gDbkart1LLg",
          "category": "5. Optimization & RL",
          "description": "Step-by-step Gridworld walkthrough for value iteration and Q-learning (Mahesh Huddar)."
        },
        {
          "time": "Exp 12",
          "seconds": 0,
          "title": "Q-Learning Explained: Model-Free Reinforcement Learning",
          "url": "https://www.youtube.com/watch?v=kEGAMppyWkQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/kEGAMppyWkQ",
          "category": "5. Optimization & RL",
          "description": "Temporal difference updates, Q-tables, and epsilon-greedy exploration (AssemblyAI)."
        }
      ]
    },
    tamilVideo: {
      "url": "https://www.youtube-nocookie.com/embed/L7NikWh1dgk",
      "title": "Artificial Intelligence Complete Lecture Series in Tamil",
      "description": "Curated Tamil AI lectures covering BFS, DFS, UCS, IDDFS, Heuristics, Greedy Best-First Search, A* Search, Minimax & Alpha-Beta Pruning, CSP & N-Queens Backtracking, Propositional & Predicate Logic, Forward/Backward Chaining, Expert Systems, Bayesian Networks (construction & inference), and MDPs.",
      "duration": "18 Curated Tamil Lectures (Search, CSP, Logic, Bayes & MDP)",
      "channel": "CSE TAMIL (Deeba Kannan), 4G Silver Academy தமிழ் & Tamil AI Educators",
      "timestamps": [
        {
          "time": "Mod 1",
          "seconds": 0,
          "title": "Uninformed Search: Breadth-First Search (BFS) in Tamil",
          "url": "https://www.youtube.com/watch?v=L7NikWh1dgk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/L7NikWh1dgk",
          "category": "Uninformed Search",
          "description": "CSE TAMIL — Deeba Kannan."
        },
        {
          "time": "Mod 2",
          "seconds": 0,
          "title": "Uninformed Search: Depth-First Search (DFS) in Tamil",
          "url": "https://www.youtube.com/watch?v=tktQP5qU-Tg",
          "embedUrl": "https://www.youtube-nocookie.com/embed/tktQP5qU-Tg",
          "category": "Uninformed Search",
          "description": "CSE TAMIL — Deeba Kannan."
        },
        {
          "time": "Mod 3",
          "seconds": 0,
          "title": "Uniform Cost Search (UCS) in Tamil",
          "url": "https://www.youtube.com/watch?v=MuyoaHv-eAI",
          "embedUrl": "https://www.youtube-nocookie.com/embed/MuyoaHv-eAI",
          "category": "Uninformed Search",
          "description": "CSE TAMIL — Deeba Kannan."
        },
        {
          "time": "Mod 4",
          "seconds": 0,
          "title": "Iterative Deepening (IDDFS) & Bidirectional Search in Tamil",
          "url": "https://www.youtube.com/watch?v=40v0Vz1u54k",
          "embedUrl": "https://www.youtube-nocookie.com/embed/40v0Vz1u54k",
          "category": "Uninformed Search",
          "description": "CSDesk — Iterative deepening and bidirectional state-space search."
        },
        {
          "time": "Mod 5",
          "seconds": 0,
          "title": "Heuristic Functions & Informed Search in Tamil",
          "url": "https://www.youtube.com/watch?v=xUApA4iCXjQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/xUApA4iCXjQ",
          "category": "Informed Search",
          "description": "CSE TAMIL — Heuristic evaluation concepts."
        },
        {
          "time": "Mod 6",
          "seconds": 0,
          "title": "Greedy Best-First Search Algorithm in Tamil",
          "url": "https://www.youtube.com/watch?v=ZPQQ9rhVdlQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/ZPQQ9rhVdlQ",
          "category": "Informed Search",
          "description": "CSE TAMIL — Deeba Kannan."
        },
        {
          "time": "Mod 7",
          "seconds": 0,
          "title": "A* Search Algorithm in Tamil",
          "url": "https://www.youtube.com/watch?v=SiNqzMGmDE8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/SiNqzMGmDE8",
          "category": "Informed Search",
          "description": "CSE TAMIL — Deeba Kannan."
        },
        {
          "time": "Mod 8",
          "seconds": 0,
          "title": "Adversarial Search: Minimax & Alpha-Beta Pruning in Tamil",
          "url": "https://www.youtube.com/watch?v=fYvdDU1ee98",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fYvdDU1ee98",
          "category": "Adversarial Search",
          "description": "4G Silver Academy தமிழ் — Game trees, Minimax, and Alpha-Beta pruning."
        },
        {
          "time": "Mod 9",
          "seconds": 0,
          "title": "Alpha-Beta Pruning Worked Example in Tamil",
          "url": "https://www.youtube.com/watch?v=NHWGHO-uiX8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/NHWGHO-uiX8",
          "category": "Adversarial Search",
          "description": "CSE TAMIL — Deeba Kannan."
        },
        {
          "time": "Mod 10",
          "seconds": 0,
          "title": "Constraint Satisfaction Problems (CSP) in Tamil",
          "url": "https://www.youtube.com/watch?v=8PNovHgY9t4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/8PNovHgY9t4",
          "category": "Constraint Satisfaction",
          "description": "CSE TAMIL — Deeba Kannan."
        },
        {
          "time": "Mod 11",
          "seconds": 0,
          "title": "Backtracking Solver: N-Queens Problem in Tamil",
          "url": "https://www.youtube.com/watch?v=FyPAv2pXpC4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/FyPAv2pXpC4",
          "category": "Constraint Satisfaction",
          "description": "Dr. K Kalaivani — N-Queens backtracking tutorial in Tamil."
        },
        {
          "time": "Mod 12",
          "seconds": 0,
          "title": "Propositional Logic & Truth Tables in Tamil",
          "url": "https://www.youtube.com/watch?v=ABBsIJa5jm4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/ABBsIJa5jm4",
          "category": "Knowledge & Inference",
          "description": "CSE TAMIL — Deeba Kannan."
        },
        {
          "time": "Mod 13",
          "seconds": 0,
          "title": "First-Order Predicate Logic in Tamil",
          "url": "https://www.youtube.com/watch?v=ocN6psqTEuw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/ocN6psqTEuw",
          "category": "Knowledge & Inference",
          "description": "CSE TAMIL — Deeba Kannan."
        },
        {
          "time": "Mod 14",
          "seconds": 0,
          "title": "Forward & Backward Chaining Inference in Tamil",
          "url": "https://www.youtube.com/watch?v=Rzh906gvz9I",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Rzh906gvz9I",
          "category": "Knowledge & Inference",
          "description": "DEEBA KANNAN — Forward and backward chaining rule-based inference."
        },
        {
          "time": "Mod 15",
          "seconds": 0,
          "title": "Expert System Architecture in Tamil",
          "url": "https://www.youtube.com/watch?v=iaqBMjGyhww",
          "embedUrl": "https://www.youtube-nocookie.com/embed/iaqBMjGyhww",
          "category": "Knowledge & Inference",
          "description": "CSE TAMIL — Knowledge base, inference engine, and user interface."
        },
        {
          "time": "Mod 16",
          "seconds": 0,
          "title": "Bayesian Belief Network Construction in Tamil",
          "url": "https://www.youtube.com/watch?v=DDXfGOI1WHs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/DDXfGOI1WHs",
          "category": "Probabilistic Reasoning",
          "description": "CSE TAMIL — Deeba Kannan."
        },
        {
          "time": "Mod 17",
          "seconds": 0,
          "title": "Bayesian Network Exact & Approximate Inference in Tamil",
          "url": "https://www.youtube.com/watch?v=x1nctePxyN8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/x1nctePxyN8",
          "category": "Probabilistic Reasoning",
          "description": "4G Silver Academy தமிழ் — Exact and approximate probabilistic inference."
        },
        {
          "time": "Mod 18",
          "seconds": 0,
          "title": "Markov Decision Processes (MDP) in Tamil",
          "url": "https://www.youtube.com/watch?v=t2UOeBwBBl8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/t2UOeBwBBl8",
          "category": "Reinforcement Learning",
          "description": "World tech tamil channel — MDP foundations for reinforcement learning."
        }
      ]
    },
    playlists: [
      {
        "title": "Artificial Intelligence Search, Logic & Reasoning Series (Tamil)",
        "url": "https://www.youtube.com/watch?v=L7NikWh1dgk",
        "embedUrl": "https://www.youtube-nocookie.com/embed/L7NikWh1dgk",
        "language": "Tamil",
        "channel": "CSE TAMIL",
        "videoCount": "18 Lectures",
        "description": "Genuine Tamil AI lectures covering BFS, DFS, UCS, A*, Minimax/Alpha-Beta, CSP/N-Queens, Logic, Bayesian Networks, and MDPs."
      },
      {
        "title": "Harvard CS50's Artificial Intelligence with Python (English)",
        "url": "https://www.youtube.com/watch?v=5NgNicANyqM",
        "embedUrl": "https://www.youtube-nocookie.com/embed/5NgNicANyqM",
        "language": "English",
        "channel": "freeCodeCamp.org",
        "videoCount": "11h 51m Full Course",
        "description": "Complete university AI course covering search, knowledge, uncertainty, optimization, learning, neural networks, and language."
      }
    ],
    semester: "Semester 5",
    resources: [
      {
        title: "A* Search & Heuristic Evaluation Guide",
        source: "GeeksforGeeks",
        url: "/resources/ai-search-gfg",
        materialId: "ai-search-gfg",
        description: "Evaluation function f(n) = g(n) + h(n), admissible heuristics, 8-puzzle state solver, and graph search.",
        category: "Heuristic Search"
      },
      {
        title: "Adversarial Search & Alpha-Beta Pruning",
        source: "GeeksforGeeks",
        url: "/resources/ai-minimax-gfg",
        materialId: "ai-minimax-gfg",
        description: "Minimax decision rules, zero-sum game trees, branch pruning conditions, and Tic-Tac-Toe engine.",
        category: "Game Theory & Search"
      },
      {
        title: "Python for AI & Heuristic Solvers",
        source: "W3Schools",
        url: "/resources/ai-w3schools-python",
        materialId: "ai-w3schools-python",
        description: "Python priority queues, state-space representations, heuristic cost functions, and CSP backtracking.",
        category: "AI Programming"
      }
    ]
  },

  {
    id: "big-data-analytics",
    code: "CS8711",
    name: "Big Data Analytics Lab",
    shortTitle: "BDAL",
    discipline: "Artificial Intelligence & Data Science",
    disciplineSlug: "aids",
    shortDesc: "Deploy distributed MapReduce paradigms, Hadoop HDFS file architectures, NoSQL database operations, K-Means clustering, and linear regression on big data.",
    description: "Hands-on Big Data computing laboratory focusing on Hadoop Distributed File System (HDFS) node replication, distributed MapReduce computing workflows, matrix multiplication, word count, unstructured data ingestion into NoSQL databases, distributed K-Means clustering, and distributed linear regression.",
    institute: "VSB Engineering College, Karur",
    department: "Department of Artificial Intelligence & Data Science",
    difficulty: "Advanced",
    experimentsCount: 7,
    rating: 4.91,
    ratingsCount: 275,
    iconName: "BarChart3",
    tags: ["Hadoop HDFS", "MapReduce", "Apache Spark", "PySpark", "NoSQL MongoDB"],
    bannerGradient: "from-amber-700 via-orange-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/1vbXmCrkT3Y",
    englishVideo: {
      "url": "https://www.youtube-nocookie.com/embed/1vbXmCrkT3Y",
      "title": "Big Data & Hadoop Full Course + CS8711 Lab Tutorials (English)",
      "description": "Verified Edureka Hadoop course chapters paired with dedicated lab videos covering Hadoop installation/modes, HDFS CLI, Matrix Multiplication MapReduce, WordCount MapReduce, Apache Hive, Apache HBase, Apache Sqoop, PySpark, and MongoDB.",
      "duration": "10h 27m (Edureka Course) + 9 Lab Deep-Dives",
      "channel": "edureka!, freeCodeCamp.org & Big Data Educators",
      "timestamps": [
        {
          "time": "00:00",
          "seconds": 0,
          "title": "Big Data Introduction & Course Agenda",
          "url": "https://www.youtube.com/watch?v=1vbXmCrkT3Y",
          "embedUrl": "https://www.youtube-nocookie.com/embed/1vbXmCrkT3Y",
          "category": "1. Hadoop & HDFS",
          "description": "Big Data fundamentals, 5 V's, and Hadoop ecosystem roadmap (edureka!)."
        },
        {
          "time": "54:53",
          "seconds": 3293,
          "title": "Apache Hadoop & Cluster Architecture",
          "url": "https://www.youtube.com/watch?v=1vbXmCrkT3Y&t=3293s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/1vbXmCrkT3Y?start=3293",
          "category": "1. Hadoop & HDFS",
          "description": "Core Hadoop architecture and distributed processing overview (edureka!)."
        },
        {
          "time": "Exp 1",
          "seconds": 0,
          "title": "Hadoop Installation in Ubuntu, Modes & Configuration",
          "url": "https://www.youtube.com/watch?v=m4Iojjt4pBs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/m4Iojjt4pBs",
          "category": "1. Hadoop & HDFS",
          "description": "Step-by-step Ubuntu Hadoop installation, XML configs, NameNode format, and Cluster UI (VivTronics)."
        },
        {
          "time": "1:00:38",
          "seconds": 3638,
          "title": "HDFS Architecture: NameNode, DataNode & Replication",
          "url": "https://www.youtube.com/watch?v=1vbXmCrkT3Y&t=3638s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/1vbXmCrkT3Y?start=3638",
          "category": "1. Hadoop & HDFS",
          "description": "HDFS blocks, secondary NameNode checkpointing, and read/write paths (edureka!)."
        },
        {
          "time": "Exp 2",
          "seconds": 0,
          "title": "HDFS CLI File Management Commands & Example",
          "url": "https://www.youtube.com/watch?v=7O56u3LyPTY",
          "embedUrl": "https://www.youtube-nocookie.com/embed/7O56u3LyPTY",
          "category": "1. Hadoop & HDFS",
          "description": "Practical HDFS shell tasks: mkdir, put, ls, cat, and rm (IvyProSchool)."
        },
        {
          "time": "1:20:43",
          "seconds": 4843,
          "title": "MapReduce Framework & YARN Workflow",
          "url": "https://www.youtube.com/watch?v=1vbXmCrkT3Y&t=4843s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/1vbXmCrkT3Y?start=4843",
          "category": "2. MapReduce Paradigms",
          "description": "Mapper, shuffle-sort, reducer pipeline, WordCount, and YARN (edureka!)."
        },
        {
          "time": "Exp 3",
          "seconds": 0,
          "title": "Matrix Multiplication with Hadoop MapReduce",
          "url": "https://www.youtube.com/watch?v=hBR4a0InHzw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/hBR4a0InHzw",
          "category": "2. MapReduce Paradigms",
          "description": "CS8711 lab walkthrough for matrix multiplication using MapReduce (RITCSE DEPARTMENT)."
        },
        {
          "time": "Exp 4",
          "seconds": 0,
          "title": "WordCount MapReduce Program in Java",
          "url": "https://www.youtube.com/watch?v=uH5y6nTo_04",
          "embedUrl": "https://www.youtube-nocookie.com/embed/uH5y6nTo_04",
          "category": "2. MapReduce Paradigms",
          "description": "WordCount mapper, reducer, and driver implementation in Java (Mahesh Huddar)."
        },
        {
          "time": "Exp 5",
          "seconds": 0,
          "title": "Apache Hive Installation & Setup Tutorial",
          "url": "https://www.youtube.com/watch?v=Dqo1ahdBK_A",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Dqo1ahdBK_A",
          "category": "3. Warehousing & NoSQL",
          "description": "Installing and configuring Apache Hive with Hadoop (Veera Sekhar)."
        },
        {
          "time": "6:13:05",
          "seconds": 22385,
          "title": "Apache HBase Architecture & Shell Commands",
          "url": "https://www.youtube.com/watch?v=1vbXmCrkT3Y&t=22385s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/1vbXmCrkT3Y?start=22385",
          "category": "3. Warehousing & NoSQL",
          "description": "NoSQL types, HBase vs RDBMS, architecture, and shell commands (edureka!)."
        },
        {
          "time": "Exp 6",
          "seconds": 0,
          "title": "Apache HBase Installation Guide",
          "url": "https://www.youtube.com/watch?v=KHrZpv0sjcw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KHrZpv0sjcw",
          "category": "3. Warehousing & NoSQL",
          "description": "Hands-on standalone Apache HBase installation (Data Engineering)."
        },
        {
          "time": "2:24:13",
          "seconds": 8653,
          "title": "Apache Sqoop: Import & Export Overview",
          "url": "https://www.youtube.com/watch?v=1vbXmCrkT3Y&t=8653s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/1vbXmCrkT3Y?start=8653",
          "category": "4. Ingestion & Modern Big Data",
          "description": "Sqoop architecture, RDBMS-to-Hadoop import, and export commands (edureka!)."
        },
        {
          "time": "Exp 7",
          "seconds": 0,
          "title": "Apache Sqoop: Import Data from MySQL to Hive",
          "url": "https://www.youtube.com/watch?v=2_oU926WVEQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/2_oU926WVEQ",
          "category": "4. Ingestion & Modern Big Data",
          "description": "Step-by-step MySQL to Apache Hive ingestion using Sqoop (Unboxing Big Data)."
        },
        {
          "time": "Spark",
          "seconds": 0,
          "title": "PySpark DataFrames & Analytics Tutorial",
          "url": "https://www.youtube.com/watch?v=_C8kWso4ne4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/_C8kWso4ne4",
          "category": "4. Ingestion & Modern Big Data",
          "description": "PySpark DataFrames, filtering, groupBy aggregations, and MLlib basics (freeCodeCamp.org)."
        },
        {
          "time": "NoSQL",
          "seconds": 0,
          "title": "MongoDB Crash Course & Queries",
          "url": "https://www.youtube.com/watch?v=ofme2o29ngU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/ofme2o29ngU",
          "category": "4. Ingestion & Modern Big Data",
          "description": "Document modeling, CRUD operations, and query pipelines (Web Dev Simplified)."
        }
      ]
    },
    tamilVideo: {
      "url": "https://www.youtube-nocookie.com/embed/lwNLAFzleQM",
      "title": "Big Data Analytics, Hadoop, Hive, PySpark & MongoDB in Tamil",
      "description": "Genuine Tamil Big Data and Data Engineering modules covering Hadoop architecture, HDFS, YARN, MapReduce WordCount, Apache Hive, HBase, Sqoop migration, PySpark, and MongoDB.",
      "duration": "12 Curated Tamil Modules (incl. 12h Data Eng. & 8h PySpark Series)",
      "channel": "Data Engineering, Murugan Tech World, BigDatapediaAI & Tamil Educators",
      "timestamps": [
        {
          "time": "Mod 1",
          "seconds": 0,
          "title": "Data Engineering Full Course (12h Part 1) in Tamil",
          "url": "https://www.youtube.com/watch?v=lwNLAFzleQM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/lwNLAFzleQM",
          "category": "Big Data Foundations",
          "description": "Data Engineering — Comprehensive Tamil Data Engineering roadmap."
        },
        {
          "time": "Mod 2",
          "seconds": 0,
          "title": "Hadoop in Big Data Analytics (CCS334) in Tamil",
          "url": "https://www.youtube.com/watch?v=Q0KtlaFb6lQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Q0KtlaFb6lQ",
          "category": "Big Data Foundations",
          "description": "Murugan Tech World — Anna University Reg 2021 Big Data Hadoop lecture."
        },
        {
          "time": "Mod 3",
          "seconds": 0,
          "title": "HDFS Complete Tutorial & Architecture in Tamil",
          "url": "https://www.youtube.com/watch?v=dEARFN6QGss",
          "embedUrl": "https://www.youtube-nocookie.com/embed/dEARFN6QGss",
          "category": "HDFS Operations",
          "description": "Data Engineering — Hadoop Distributed File System explained in Tamil."
        },
        {
          "time": "Mod 4",
          "seconds": 0,
          "title": "YARN Resource Manager & Job Scheduling in Tamil",
          "url": "https://www.youtube.com/watch?v=_yKjpjHy5zk",
          "embedUrl": "https://www.youtube-nocookie.com/embed/_yKjpjHy5zk",
          "category": "Hadoop Architecture",
          "description": "100marks — Episode 10 Big Data YARN in Tamil."
        },
        {
          "time": "Mod 5",
          "seconds": 0,
          "title": "MapReduce Complete Video in Tamil",
          "url": "https://www.youtube.com/watch?v=YPm3WQi-UOo",
          "embedUrl": "https://www.youtube-nocookie.com/embed/YPm3WQi-UOo",
          "category": "MapReduce Framework",
          "description": "Data Engineering — Full MapReduce processing model in Tamil."
        },
        {
          "time": "Mod 6",
          "seconds": 0,
          "title": "Word Count using MapReduce Lab Practical in Tamil",
          "url": "https://www.youtube.com/watch?v=htSucw-41O8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/htSucw-41O8",
          "category": "MapReduce Framework",
          "description": "Cyber CodeX — CCS334 EX 4 WordCount practical demonstration."
        },
        {
          "time": "Mod 7",
          "seconds": 0,
          "title": "Apache Hive Introduction & Architecture in Tamil",
          "url": "https://www.youtube.com/watch?v=m69i3crg6v8",
          "embedUrl": "https://www.youtube-nocookie.com/embed/m69i3crg6v8",
          "category": "Data Warehousing",
          "description": "Data Engineering — Hive architecture and data warehousing in Tamil."
        },
        {
          "time": "Mod 8",
          "seconds": 0,
          "title": "Big Data Apache Hive Course Introduction in Tamil",
          "url": "https://www.youtube.com/watch?v=MdQcQeZ-RJ4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/MdQcQeZ-RJ4",
          "category": "Data Warehousing",
          "description": "Free Tech Tamil — Free Hadoop/Hive series in Tamil."
        },
        {
          "time": "Mod 9",
          "seconds": 0,
          "title": "Apache HBase Installation in Tamil",
          "url": "https://www.youtube.com/watch?v=sgTugGHUNZg",
          "embedUrl": "https://www.youtube-nocookie.com/embed/sgTugGHUNZg",
          "category": "NoSQL Analytics",
          "description": "Data Engineering — Step-by-step HBase installation in Tamil."
        },
        {
          "time": "Mod 10",
          "seconds": 0,
          "title": "Apache Sqoop Data Migration POC in Tamil",
          "url": "https://www.youtube.com/watch?v=G-y4W3rVuYE",
          "embedUrl": "https://www.youtube-nocookie.com/embed/G-y4W3rVuYE",
          "category": "Data Ingestion",
          "description": "Data Engineering — Relational database to Hadoop migration using Sqoop."
        },
        {
          "time": "Mod 11",
          "seconds": 0,
          "title": "PySpark Live Class Part 1 (8 Hours) in Tamil",
          "url": "https://www.youtube.com/watch?v=F95NA3xBY9Q",
          "embedUrl": "https://www.youtube-nocookie.com/embed/F95NA3xBY9Q",
          "category": "Apache Spark",
          "description": "BigDatapediaAI — PySpark hands-on training in Tamil."
        },
        {
          "time": "Mod 12",
          "seconds": 0,
          "title": "MongoDB Tutorial for Beginners Full Course in Tamil",
          "url": "https://www.youtube.com/watch?v=Svo-tPQ4GGU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Svo-tPQ4GGU",
          "category": "NoSQL Analytics",
          "description": "JVL code — Complete MongoDB NoSQL beginner course in Tamil."
        }
      ]
    },
    playlists: [
      {
        "title": "CCS334 - Big Data Analytics | Anna University Reg 2021 (Tamil)",
        "url": "https://www.youtube.com/playlist?list=PLfNKAsmI385ICtRCRhiwxT9rCfYxOmUD8",
        "embedUrl": "https://www.youtube-nocookie.com/embed/videoseries?list=PLfNKAsmI385ICtRCRhiwxT9rCfYxOmUD8",
        "language": "Tamil",
        "channel": "PK Educational Institute",
        "videoCount": "24 Videos",
        "description": "Verified 24-video Tamil Big Data Analytics playlist covering Hadoop, HDFS, MapReduce, and ecosystem tools."
      },
      {
        "title": "Big Data & Hadoop Full Course (English)",
        "url": "https://www.youtube.com/watch?v=1vbXmCrkT3Y",
        "embedUrl": "https://www.youtube-nocookie.com/embed/1vbXmCrkT3Y",
        "language": "English",
        "channel": "edureka!",
        "videoCount": "10h 27m Full Course",
        "description": "Distributed storage architecture, HDFS NameNodes, MapReduce, Sqoop, and Apache HBase."
      }
    ],
    semester: "Semester 5",
    resources: [
      {
        title: "Hadoop Architecture & MapReduce Paradigm",
        source: "GeeksforGeeks",
        url: "/resources/big-data-hadoop-gfg",
        materialId: "big-data-hadoop-gfg",
        description: "Characteristics of Big Data (5 V's), HDFS NameNode/DataNode architecture, block replication, and MapReduce.",
        category: "Big Data & HDFS"
      },
      {
        title: "Apache Spark & PySpark RDD Analytics",
        source: "GeeksforGeeks",
        url: "/resources/big-data-spark-gfg",
        materialId: "big-data-spark-gfg",
        description: "In-memory distributed computing, RDD transformations vs actions, Spark SQL, and lazy evaluation engine.",
        category: "Distributed Analytics"
      },
      {
        title: "MongoDB & NoSQL Aggregation Pipeline",
        source: "W3Schools",
        url: "/resources/big-data-mongodb-w3schools",
        materialId: "big-data-mongodb-w3schools",
        description: "Document storage model, JSON BSON queries, multi-stage aggregation pipelines ($match, $group, $sort).",
        category: "NoSQL Databases"
      }
    ]
  },

  {
    id: "cloud-service-management",
    code: "CS8811",
    name: "Cloud Service Management Lab",
    shortTitle: "CSML",
    discipline: "Artificial Intelligence & Data Science",
    disciplineSlug: "aids",
    shortDesc: "Provision scalable AWS EC2/S3 cloud infrastructure, Docker containerization, AWS Lambda serverless microservices, and Kubernetes orchestration.",
    description: "Explore modern Cloud Service Management and DevOps orchestration: automated virtual machine provisioning (AWS EC2), scalable object storage (AWS S3), containerization with Docker, event-driven serverless computing with AWS Lambda, and multi-service deployment using Kubernetes & IAM security policies.",
    institute: "VSB Engineering College, Karur",
    department: "Department of Artificial Intelligence & Data Science",
    difficulty: "Advanced",
    experimentsCount: 5,
    rating: 4.89,
    ratingsCount: 260,
    iconName: "Cloud",
    tags: ["AWS EC2", "AWS S3", "Docker", "AWS Lambda", "Kubernetes"],
    bannerGradient: "from-teal-700 via-cyan-950 to-slate-950",
    videoUrl: "https://www.youtube-nocookie.com/embed/2LaAJq1lB1Q",
    englishVideo: {
      "url": "https://www.youtube-nocookie.com/embed/2LaAJq1lB1Q",
      "title": "Cloud Computing, AWS, Docker & Kubernetes Complete Suite (English)",
      "description": "Verified Edureka Cloud Computing chapters (EC2, S3, IAM, VPC) plus CS8811 governance/FinOps tutorials (AWS Organizations, Pricing Calculator, CloudWatch, Budgets, Multi-Cloud comparison) and Docker, Docker Compose, Lambda, and Kubernetes.",
      "duration": "10h 17m (Edureka Course) + 9 Lab Deep-Dives",
      "channel": "edureka!, Amazon Web Services, freeCodeCamp.org & Cloud Educators",
      "timestamps": [
        {
          "time": "00:00",
          "seconds": 0,
          "title": "Cloud Service & Deployment Models Overview",
          "url": "https://www.youtube.com/watch?v=2LaAJq1lB1Q",
          "embedUrl": "https://www.youtube-nocookie.com/embed/2LaAJq1lB1Q",
          "category": "1. Cloud Foundations",
          "description": "Introduction to Cloud Computing, IaaS/PaaS/SaaS, and deployment models (edureka!)."
        },
        {
          "time": "2:47:08",
          "seconds": 10028,
          "title": "AWS EC2 Instances & Virtual Compute Provisioning",
          "url": "https://www.youtube.com/watch?v=2LaAJq1lB1Q&t=10028s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/2LaAJq1lB1Q?start=10028",
          "category": "1. Cloud Foundations",
          "description": "Launching and configuring EC2 virtual servers (edureka!)."
        },
        {
          "time": "3:22:39",
          "seconds": 12159,
          "title": "AWS S3 Object Storage, Versioning & Lifecycle Policies",
          "url": "https://www.youtube.com/watch?v=2LaAJq1lB1Q&t=12159s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/2LaAJq1lB1Q?start=12159",
          "category": "1. Cloud Foundations",
          "description": "Buckets, versioning, cross-region replication, and lifecycle rules (edureka!)."
        },
        {
          "time": "3:58:11",
          "seconds": 14291,
          "title": "AWS IAM, Roles & KMS Security",
          "url": "https://www.youtube.com/watch?v=2LaAJq1lB1Q&t=14291s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/2LaAJq1lB1Q?start=14291",
          "category": "1. Cloud Foundations",
          "description": "Identity and access management policies and encryption keys (edureka!)."
        },
        {
          "time": "4:43:30",
          "seconds": 17010,
          "title": "AWS Networking & Virtual Private Cloud (VPC)",
          "url": "https://www.youtube.com/watch?v=2LaAJq1lB1Q&t=17010s",
          "embedUrl": "https://www.youtube-nocookie.com/embed/2LaAJq1lB1Q?start=17010",
          "category": "1. Cloud Foundations",
          "description": "Subnets, route tables, gateways, and VPC networking (edureka!)."
        },
        {
          "time": "Exp 1",
          "seconds": 0,
          "title": "AWS Organizations: Multi-Account, OUs, SCPs & RBAC",
          "url": "https://www.youtube.com/watch?v=0IcWtL_LzIw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/0IcWtL_LzIw",
          "category": "2. Cloud Governance & FinOps",
          "description": "Organizational Units, Service Control Policies, and consolidated billing (Our Cloud School)."
        },
        {
          "time": "Exp 2",
          "seconds": 0,
          "title": "AWS Pricing Calculator & Cost Modeling",
          "url": "https://www.youtube.com/watch?v=umjkAGtFqlw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/umjkAGtFqlw",
          "category": "2. Cloud Governance & FinOps",
          "description": "Estimating web application TCO and cloud resource budgets (Digital Cloud Academy)."
        },
        {
          "time": "Exp 3",
          "seconds": 0,
          "title": "AWS CloudWatch Metrics & Alarms",
          "url": "https://www.youtube.com/watch?v=3qXSHMTZPKM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/3qXSHMTZPKM",
          "category": "2. Cloud Governance & FinOps",
          "description": "Monitoring infrastructure metrics and configuring CloudWatch alarms (CloudWolf AWS)."
        },
        {
          "time": "Exp 4",
          "seconds": 0,
          "title": "AWS Budgets & Billing Alerts Tutorial",
          "url": "https://www.youtube.com/watch?v=O0sofGVT7uw",
          "embedUrl": "https://www.youtube-nocookie.com/embed/O0sofGVT7uw",
          "category": "2. Cloud Governance & FinOps",
          "description": "Official AWS guide for setting budget thresholds and billing alerts (Amazon Web Services)."
        },
        {
          "time": "Exp 5",
          "seconds": 0,
          "title": "AWS vs Azure vs Google Cloud Pricing & Services",
          "url": "https://www.youtube.com/watch?v=CAsbLNSb9Cs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/CAsbLNSb9Cs",
          "category": "2. Cloud Governance & FinOps",
          "description": "Multi-cloud cost benchmarking and free-tier comparison (ClayDesk E-Learning)."
        },
        {
          "time": "Docker",
          "seconds": 0,
          "title": "Docker Tutorial for Beginners (2h 10m)",
          "url": "https://www.youtube.com/watch?v=fqMOX6JJhGo",
          "embedUrl": "https://www.youtube-nocookie.com/embed/fqMOX6JJhGo",
          "category": "3. Containers, Serverless & K8s",
          "description": "Writing Dockerfiles, building images, volumes, and containers (freeCodeCamp.org)."
        },
        {
          "time": "Compose",
          "seconds": 0,
          "title": "Docker Compose Multi-Container Tutorial (33m)",
          "url": "https://www.youtube.com/watch?v=HG6yIjZapSA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/HG6yIjZapSA",
          "category": "3. Containers, Serverless & K8s",
          "description": "Defining multi-service applications in docker-compose.yml (Programming with Mosh)."
        },
        {
          "time": "Lambda",
          "seconds": 0,
          "title": "AWS Lambda Serverless Beginners Tutorial",
          "url": "https://www.youtube.com/watch?v=QuMy8acc6eQ",
          "embedUrl": "https://www.youtube-nocookie.com/embed/QuMy8acc6eQ",
          "category": "3. Containers, Serverless & K8s",
          "description": "Creating and deploying your first serverless AWS Lambda function (AWS with Jaymit)."
        },
        {
          "time": "K8s",
          "seconds": 0,
          "title": "Kubernetes Tutorial for Beginners (4 Hours)",
          "url": "https://www.youtube.com/watch?v=X48VuDVv0do",
          "embedUrl": "https://www.youtube-nocookie.com/embed/X48VuDVv0do",
          "category": "3. Containers, Serverless & K8s",
          "description": "Pods, services, deployments, ConfigMaps, and Kubernetes architecture (TechWorld with Nana)."
        }
      ]
    },
    tamilVideo: {
      "url": "https://www.youtube-nocookie.com/embed/8CnuGPfmOPs",
      "title": "Cloud Computing, AWS, Docker & Kubernetes in Tamil",
      "description": "Genuine 2h 03m UNIQ Technologies Cloud Computing Full Course in Tamil paired with 12 standalone Tamil deep-dives covering AWS EC2, S3, VPC, Security Groups/NACLs, IAM, CloudWatch, Lambda, Docker, Dockerfile, Docker Compose, and Kubernetes.",
      "duration": "2h 03m (Cloud Full Course) + 12 Standalone Tamil Modules",
      "channel": "UNIQ Technologies, BTree Systems, Simply Byte - Tamil & SELVA Tech & ITOps",
      "timestamps": [
        {
          "time": "00:00",
          "seconds": 0,
          "title": "Cloud Computing Full Course (2h 03m: IaaS/PaaS/SaaS) in Tamil",
          "url": "https://www.youtube.com/watch?v=8CnuGPfmOPs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/8CnuGPfmOPs",
          "category": "Cloud Concepts",
          "description": "UNIQ Technologies — Cloud models, deployment types, and AWS basics (7419s total)."
        },
        {
          "time": "Mod 2",
          "seconds": 0,
          "title": "AWS Full Course in One Video (6+ Hours) in Tamil",
          "url": "https://www.youtube.com/watch?v=-kXMuf_EjQs",
          "embedUrl": "https://www.youtube-nocookie.com/embed/-kXMuf_EjQs",
          "category": "AWS Core",
          "description": "BTree Systems — End-to-end AWS EC2, IAM, VPC, S3, and EFS in Tamil."
        },
        {
          "time": "Mod 3",
          "seconds": 0,
          "title": "AWS EC2 Full Course & Real-Time Deployment in Tamil",
          "url": "https://www.youtube.com/watch?v=JMPz-tcqbCo",
          "embedUrl": "https://www.youtube-nocookie.com/embed/JMPz-tcqbCo",
          "category": "AWS Core",
          "description": "Simply Byte - Tamil — EC2 virtual servers and deployment."
        },
        {
          "time": "Mod 4",
          "seconds": 0,
          "title": "AWS S3 Object Storage Full Tutorial in Tamil",
          "url": "https://www.youtube.com/watch?v=M8gNm7XrMDE",
          "embedUrl": "https://www.youtube-nocookie.com/embed/M8gNm7XrMDE",
          "category": "AWS Core",
          "description": "BTree Systems — S3 buckets, versioning, static hosting, and policies."
        },
        {
          "time": "Mod 5",
          "seconds": 0,
          "title": "AWS VPC Full Course: Subnets, Route Tables & NAT in Tamil",
          "url": "https://www.youtube.com/watch?v=ljx5SVXVX78",
          "embedUrl": "https://www.youtube-nocookie.com/embed/ljx5SVXVX78",
          "category": "AWS Core",
          "description": "SELVA Tech & ITOps — Custom VPC architecture, IGW, and NAT gateway."
        },
        {
          "time": "Mod 6",
          "seconds": 0,
          "title": "VPC Security Groups & Network ACLs in Tamil",
          "url": "https://www.youtube.com/watch?v=VBIwHtLfMuM",
          "embedUrl": "https://www.youtube-nocookie.com/embed/VBIwHtLfMuM",
          "category": "AWS Core",
          "description": "CourseJet — Configuring stateful Security Groups and stateless NACLs."
        },
        {
          "time": "Mod 7",
          "seconds": 0,
          "title": "AWS IAM Complete Tutorial: Users, Roles & Policies in Tamil",
          "url": "https://www.youtube.com/watch?v=GniNbcFhEto",
          "embedUrl": "https://www.youtube-nocookie.com/embed/GniNbcFhEto",
          "category": "AWS Security & Monitoring",
          "description": "SELVA Tech & ITOps — IAM users, JSON policies, and cross-service roles."
        },
        {
          "time": "Mod 8",
          "seconds": 0,
          "title": "AWS CloudWatch Explained & Hands-On in Tamil",
          "url": "https://www.youtube.com/watch?v=Zyy-QhuRxiU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/Zyy-QhuRxiU",
          "category": "AWS Security & Monitoring",
          "description": "Annwen Technology — Metrics, logs, and CloudWatch alarms in Tamil."
        },
        {
          "time": "Mod 9",
          "seconds": 0,
          "title": "AWS Lambda Serverless Basics in Tamil",
          "url": "https://www.youtube.com/watch?v=SdUsR57Rdu4",
          "embedUrl": "https://www.youtube-nocookie.com/embed/SdUsR57Rdu4",
          "category": "Serverless & K8s",
          "description": "Simply Byte - Tamil — Serverless functions and AWS Lambda architecture."
        },
        {
          "time": "Mod 10",
          "seconds": 0,
          "title": "Docker Tutorial for Beginners in Tamil",
          "url": "https://www.youtube.com/watch?v=9_QAItNHRzU",
          "embedUrl": "https://www.youtube-nocookie.com/embed/9_QAItNHRzU",
          "category": "DevOps & Containers",
          "description": "Simply Byte - Tamil — Container basics and Docker introduction."
        },
        {
          "time": "Mod 11",
          "seconds": 0,
          "title": "Dockerfile Tutorial & Custom Images in Tamil",
          "url": "https://www.youtube.com/watch?v=U4KKITaFi4Y",
          "embedUrl": "https://www.youtube-nocookie.com/embed/U4KKITaFi4Y",
          "category": "DevOps & Containers",
          "description": "Simply Byte - Tamil — FROM, RUN, COPY, CMD instructions and image builds."
        },
        {
          "time": "Mod 12",
          "seconds": 0,
          "title": "Docker Compose Multi-Container Full Course in Tamil",
          "url": "https://www.youtube.com/watch?v=uDRo94gEUfA",
          "embedUrl": "https://www.youtube-nocookie.com/embed/uDRo94gEUfA",
          "category": "DevOps & Containers",
          "description": "Simply Byte - Tamil — Defining multi-container apps in docker-compose.yml."
        },
        {
          "time": "Mod 13",
          "seconds": 0,
          "title": "Kubernetes Full Course (4 Hours) in Tamil",
          "url": "https://www.youtube.com/watch?v=KYk2H1Qgd5k",
          "embedUrl": "https://www.youtube-nocookie.com/embed/KYk2H1Qgd5k",
          "category": "Serverless & K8s",
          "description": "SELVA Tech & ITOps — Pods, nodes, deployments, services, and K8s orchestration."
        }
      ]
    },
    playlists: [
      {
        "title": "Cloud Computing Full Course (Tamil)",
        "url": "https://www.youtube.com/watch?v=8CnuGPfmOPs",
        "embedUrl": "https://www.youtube-nocookie.com/embed/8CnuGPfmOPs",
        "language": "Tamil",
        "channel": "UNIQ Technologies",
        "videoCount": "2h 03m Full Course",
        "description": "Cloud computing service models, deployment types, and AWS fundamentals in Tamil (7419s)."
      },
      {
        "title": "Cloud Computing Full Course (English)",
        "url": "https://www.youtube.com/watch?v=2LaAJq1lB1Q",
        "embedUrl": "https://www.youtube-nocookie.com/embed/2LaAJq1lB1Q",
        "language": "English",
        "channel": "edureka!",
        "videoCount": "10h 17m Full Course",
        "description": "Complete cloud computing curriculum covering AWS EC2/S3/IAM/VPC, Azure, and GCP."
      }
    ],
    semester: "Semester 5",
    resources: [
      {
        title: "Cloud Computing & Architecture Reference",
        source: "GeeksforGeeks",
        url: "/resources/cloud-computing-gfg",
        materialId: "cloud-computing-gfg",
        description: "IaaS, PaaS, SaaS delivery models, public/private deployment models, hypervisors, and cloud virtualization.",
        category: "Cloud Architecture"
      },
      {
        title: "Docker Containerization & Multi-Container Guide",
        source: "GeeksforGeeks",
        url: "/resources/cloud-docker-gfg",
        materialId: "cloud-docker-gfg",
        description: "Container virtualization vs VMs, Dockerfile syntax, layer caching, Docker Compose, and Kubernetes pods.",
        category: "DevOps & Containers"
      },
      {
        title: "AWS Cloud Infrastructure & Serverless Microservices",
        source: "W3Schools",
        url: "/resources/cloud-w3schools-aws",
        materialId: "cloud-w3schools-aws",
        description: "AWS EC2 compute, S3 scalable storage, IAM policies, serverless AWS Lambda, and API Gateway.",
        category: "Cloud Platforms"
      }
    ]
  }
];
