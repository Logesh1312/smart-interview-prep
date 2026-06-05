/**
 * Smart Interview Preparation Platform - Client Controller & Simulation Engine
 */

// Configuration
const API_BASE_URL = 'http://localhost:8080/api';
let isBackendConnected = false;
let currentUser = null;
let currentToken = null;

// Initial Local Seeding Databases (Fallback/Simulation Mode)
const DEFAULT_QUESTIONS = [
    { id: 1, categoryId: 1, categoryName: "Java", difficulty: "EASY", questionText: "What is the difference between JDK, JRE, and JVM?", correctAnswerGuideline: "JDK is the development kit containing tools. JRE is the runtime environment that runs the class files. JVM is the engine that compiles bytecode into machine code." },
    { id: 2, categoryId: 1, categoryName: "Java", difficulty: "MEDIUM", questionText: "Explain the concept of OOP (Object-Oriented Programming) in Java.", correctAnswerGuideline: "Java uses encapsulation, inheritance, polymorphism, and abstraction. Emphasize how these promote code reusability, maintainability, and clean design." },
    { id: 3, categoryId: 1, categoryName: "Java", difficulty: "HARD", questionText: "How does Garbage Collection work in Java, and what are the different memory spaces?", correctAnswerGuideline: "JVM memory is divided into Heap (Eden, Survivor spaces, Old Generation) and Stack. GC processes reclaim memory of unreferenced objects using algorithms like Mark-Sweep, G1, or ZGC." },
    { id: 4, categoryId: 2, categoryName: "Python", difficulty: "EASY", questionText: "What are Python list and tuple? What is the main difference between them?", correctAnswerGuideline: "Lists are mutable and declared using square brackets. Tuples are immutable and declared using parentheses. Lists are slower for indexing/searching than tuples." },
    { id: 5, categoryId: 2, categoryName: "Python", difficulty: "MEDIUM", questionText: "What is the purpose of Python decorators and how do you write a custom one?", correctAnswerGuideline: "Decorators wrap a function to modify its behavior without permanently altering it. Written using @decorator syntax and returning a wrapper function." },
    { id: 6, categoryId: 2, categoryName: "Python", difficulty: "HARD", questionText: "Explain the Global Interpreter Lock (GIL) in Python and how to bypass it for multi-core programming.", correctAnswerGuideline: "GIL is a mutex that protects access to Python objects, preventing multiple threads from executing Python bytecodes at once. Bypassed using multiprocessing or C extensions." },
    { id: 7, categoryId: 3, categoryName: "DBMS", difficulty: "EASY", questionText: "What is the difference between primary key, foreign key, and unique key?", correctAnswerGuideline: "Primary key uniquely identifies a row and cannot be null. Foreign key links to a primary key in another table. Unique key ensures values are unique but allows a null." },
    { id: 8, categoryId: 3, categoryName: "DBMS", difficulty: "MEDIUM", questionText: "What is normalization? Explain 1NF, 2NF, and 3NF.", correctAnswerGuideline: "Database design technique to minimize redundancy. 1NF: Atomic values. 2NF: 1NF + no partial dependency on primary keys. 3NF: 2NF + no transitive dependency." },
    { id: 9, categoryId: 3, categoryName: "DBMS", difficulty: "HARD", questionText: "What are ACID properties in a database transaction? Describe each.", correctAnswerGuideline: "Atomicity (all or nothing), Consistency (preserves database rules), Isolation (transactions execution doesn't interfere), Durability (updates persist even in crashes)." },
    { id: 10, categoryId: 4, categoryName: "Operating Systems", difficulty: "EASY", questionText: "What is virtual memory and what are its benefits?", correctAnswerGuideline: "Virtual memory uses storage (HDD/SSD) to simulate RAM, allowing programs to run even if they exceed physical RAM capacity. It isolates process memory spaces." },
    { id: 11, categoryId: 4, categoryName: "Operating Systems", difficulty: "MEDIUM", questionText: "What is a deadlock? What are the four necessary conditions for a deadlock to occur?", correctAnswerGuideline: "A state where processes are blocked waiting for resources held by each other. Conditions: Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait." },
    { id: 12, categoryId: 4, categoryName: "Operating Systems", difficulty: "HARD", questionText: "Describe the difference between paging and segmentation in memory management.", correctAnswerGuideline: "Paging divides memory into fixed-size blocks (pages and frames). Segmentation divides memory into variable-size logical parts based on code structure (functions, stack)." },
    { id: 13, categoryId: 5, categoryName: "Computer Networks", difficulty: "EASY", questionText: "What is the difference between TCP and UDP?", correctAnswerGuideline: "TCP is connection-oriented, reliable, orders packets, and performs flow control. UDP is connectionless, fast, unreliable, and has low overhead." },
    { id: 14, categoryId: 5, categoryName: "Computer Networks", difficulty: "MEDIUM", questionText: "Describe the steps of a TCP three-way handshake.", correctAnswerGuideline: "1. Client sends SYN (Synchronize). 2. Server responds with SYN-ACK. 3. Client replies with ACK (Acknowledge) to establish connection." },
    { id: 15, categoryId: 5, categoryName: "Computer Networks", difficulty: "HARD", questionText: "Explain what happens behind the scenes when you type a URL (like google.com) in your browser.", correctAnswerGuideline: "DNS resolves URL to IP. Browser sends HTTP/HTTPS request. TCP connection established. SSL/TLS handshake occurs. Server processes and sends HTML. Browser renders page." },
    { id: 16, categoryId: 6, categoryName: "Aptitude", difficulty: "EASY", questionText: "A car travels 360 km in 4 hours. What is its speed in meters per second (m/s)?", correctAnswerGuideline: "Speed = Distance / Time = 360 / 4 = 90 km/h. Convert to m/s: 90 * (5/18) = 25 m/s." },
    { id: 17, categoryId: 6, categoryName: "Aptitude", difficulty: "MEDIUM", questionText: "If 5 workers can build a wall in 8 days, how many days will it take 10 workers to build the same wall?", correctAnswerGuideline: "Work = Workers * Days = 5 * 8 = 40 worker-days. For 10 workers: Days = 40 / 10 = 4 days." },
    { id: 18, categoryId: 6, categoryName: "Aptitude", difficulty: "HARD", questionText: "A bag contains 5 red and 7 blue balls. If two balls are drawn at random, what is the probability that one is red and one is blue?", correctAnswerGuideline: "Total combinations = 12C2 = 66. Red and Blue choices = 5 * 7 = 35. Probability = 35/66 (approx. 0.53 or 53%)." },
    { id: 19, categoryId: 7, categoryName: "HR", difficulty: "EASY", questionText: "Tell me about yourself.", correctAnswerGuideline: "Summarize your background, key strengths, achievements, and career path, aligning them with the job description in a positive, professional tone." },
    { id: 20, categoryId: 7, categoryName: "HR", difficulty: "MEDIUM", questionText: "Describe a time you faced a conflict in a team and how you resolved it.", correctAnswerGuideline: "Use the STAR method (Situation, Task, Action, Result). Highlight empathy, active listening, open communication, and finding a win-win resolution." },
    { id: 21, categoryId: 7, categoryName: "HR", difficulty: "HARD", questionText: "Where do you see yourself in 5 years? How does this role fit into that vision?", correctAnswerGuideline: "Demonstrate ambition, commitment to growth within the company, and alignment between your professional development goals and the company's mission." }
];

const DEFAULT_LEADERBOARD = [
    { username: "CodeNinja", averageScore: 92.5, totalAttempts: 12 },
    { username: "SystemArchitect", averageScore: 86.1, totalAttempts: 8 },
    { username: "StackDev", averageScore: 78.4, totalAttempts: 15 },
    { username: "BugHunter", averageScore: 72.0, totalAttempts: 9 },
    { username: "LogicWizard", averageScore: 68.3, totalAttempts: 5 }
];

// Active State
let activeInterviewSession = {
    id: null,
    category: "",
    difficulty: "",
    questions: [],
    currentIndex: 0,
    answers: [],
    timer: null,
    secondsLeft: 60
};

let progressChartInstance = null;
let topicChartInstance = null;

// Initialize Storage if empty
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([
        { username: 'admin', email: 'admin@smartinterview.com', password: 'password123', role: 'ADMIN', fullName: 'Platform Administrator', bio: 'Default admin profile' },
        { username: 'student1', email: 'john.doe@example.com', password: 'password123', role: 'STUDENT', fullName: 'John Doe', bio: 'Computer Science student' }
    ]));
}
if (!localStorage.getItem('questions')) {
    localStorage.setItem('questions', JSON.stringify(DEFAULT_QUESTIONS));
}
if (!localStorage.getItem('leaderboard')) {
    localStorage.setItem('leaderboard', JSON.stringify(DEFAULT_LEADERBOARD));
}
if (!localStorage.getItem('interviews')) {
    localStorage.setItem('interviews', JSON.stringify([]));
}
if (!localStorage.getItem('scores')) {
    localStorage.setItem('scores', JSON.stringify([]));
}

// Check Backend Connection Status
async function checkBackendConnection() {
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: '_chk', password: '_chk' })
        });
        // If we get any response, even 401, the server is running
        isBackendConnected = true;
        console.log("Connected to Spring Boot backend successfully.");
    } catch (e) {
        isBackendConnected = false;
        console.warn("Spring Boot backend offline. Falling back to browser simulation database.");
        showNotification("Application running in local sandbox/simulation mode.", "info");
    }
}

// Core App Load Event
document.addEventListener('DOMContentLoaded', async () => {
    await checkBackendConnection();
    initAppRouting();
    initTheme();
    initAuthForms();
    initInterviewSetup();
    initQuestionsFilters();
    initAdminForm();
});

// Notifications (Toasts) Helper
function showNotification(message, type = "success") {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast-custom`;
    
    let color = "#6366f1"; // primary
    let icon = "fa-circle-info";
    if (type === "success") {
        color = "#10b981";
        icon = "fa-circle-check";
    } else if (type === "error" || type === "danger") {
        color = "#ef4444";
        icon = "fa-circle-xmark";
    } else if (type === "warning") {
        color = "#f59e0b";
        icon = "fa-triangle-exclamation";
    }

    toast.style.borderLeftColor = color;
    toast.innerHTML = `
        <i class="fa-solid ${icon} me-3 fs-5" style="color: ${color}"></i>
        <div>
            <p class="mb-0 fw-semibold">${message}</p>
        </div>
    `;
    
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = "slideIn 0.3s reverse forwards ease-out";
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Theme Config (Dark / Light Mode)
function initTheme() {
    const toggler = document.getElementById('themeToggler');
    const themeIcon = document.getElementById('themeIcon');
    const savedTheme = localStorage.getItem('theme') || 'dark';

    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    toggler.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('theme', nextTheme);
        updateThemeIcon(nextTheme);
    });
}

function updateThemeIcon(theme) {
    const themeIcon = document.getElementById('themeIcon');
    if (theme === 'dark') {
        themeIcon.className = "fa-solid fa-sun";
    } else {
        themeIcon.className = "fa-solid fa-moon";
    }
}

// Router/Page View Toggle Logic
function initAppRouting() {
    const menuItems = document.querySelectorAll('.nav-menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const targetView = item.getAttribute('data-target');
            navigateTo(targetView);
        });
    });

    document.getElementById('sidebarToggleBtn').addEventListener('click', () => {
        document.getElementById('appSidebar').classList.toggle('show');
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
        handleLogout();
    });

    document.getElementById('quickStartInterviewBtn').addEventListener('click', () => {
        navigateTo('interviewSetupView');
    });

    document.getElementById('reportBackDashboardBtn').addEventListener('click', () => {
        navigateTo('dashboardView');
    });
}

function navigateTo(viewId) {
    // Hide all views
    document.querySelectorAll('.app-view').forEach(view => {
        view.classList.add('d-none');
        view.classList.remove('active-view');
    });

    // Show target view
    const target = document.getElementById(viewId);
    target.classList.remove('d-none');
    target.classList.add('active-view');

    // Sync sidebar active class
    document.querySelectorAll('.nav-menu-item').forEach(item => {
        if (item.getAttribute('data-target') === viewId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Load view data on navigate
    if (viewId === 'dashboardView') {
        loadDashboardData();
    } else if (viewId === 'questionsView') {
        loadQuestionsList();
    } else if (viewId === 'historyView') {
        loadHistoryList();
    } else if (viewId === 'leaderboardView') {
        loadLeaderboard();
    } else if (viewId === 'adminView') {
        loadAdminPanel();
    }

    // Close mobile menu
    document.getElementById('appSidebar').classList.remove('show');
}

// Authentication Forms Login / Signup
function initAuthForms() {
    const toRegister = document.getElementById('toRegisterLink');
    const toLogin = document.getElementById('toLoginLink');
    const loginCard = document.getElementById('loginCard');
    const registerCard = document.getElementById('registerCard');

    toRegister.addEventListener('click', () => {
        loginCard.classList.add('d-none');
        registerCard.classList.remove('d-none');
    });

    toLogin.addEventListener('click', () => {
        registerCard.classList.add('d-none');
        loginCard.classList.remove('d-none');
    });

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;

        if (isBackendConnected) {
            try {
                const res = await fetch(`${API_BASE_URL}/auth/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });

                if (res.ok) {
                    const data = await res.json();
                    currentToken = data.token;
                    currentUser = {
                        username: data.username,
                        email: data.email,
                        role: data.role,
                        fullName: data.fullName
                    };
                    handleLoginSuccess();
                } else {
                    const errText = await res.text();
                    showNotification(errText || "Invalid credentials", "error");
                }
            } catch (e) {
                showNotification("Connection error. Simulating credentials...", "warning");
                simulateLogin(username, password);
            }
        } else {
            simulateLogin(username, password);
        }
    });

    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('registerUsername').value;
        const email = document.getElementById('registerEmail').value;
        const fullName = document.getElementById('registerFullName').value;
        const password = document.getElementById('registerPassword').value;

        if (isBackendConnected) {
            try {
                const res = await fetch(`${API_BASE_URL}/auth/register`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, email, fullName, password })
                });

                if (res.ok) {
                    showNotification("Account registered successfully! Please sign in.");
                    toLogin.click();
                } else {
                    const errText = await res.text();
                    showNotification(errText, "error");
                }
            } catch (e) {
                simulateRegister(username, email, fullName, password);
            }
        } else {
            simulateRegister(username, email, fullName, password);
        }
    });
}

function simulateLogin(username, password) {
    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        currentToken = "SIMULATED_JWT_KEY_TOKEN";
        handleLoginSuccess();
    } else {
        showNotification("Invalid username or password (try student1 / password123 or admin / password123)", "error");
    }
}

function simulateRegister(username, email, fullName, password) {
    const users = JSON.parse(localStorage.getItem('users'));
    if (users.find(u => u.username === username)) {
        showNotification("Username is already taken", "error");
        return;
    }
    if (users.find(u => u.email === email)) {
        showNotification("Email is already registered", "error");
        return;
    }

    users.push({ username, email, password, role: 'STUDENT', fullName, bio: 'Student candidate' });
    localStorage.setItem('users', JSON.stringify(users));
    showNotification("Registration successful! Sign in with your password.");
    document.getElementById('toLoginLink').click();
}

function handleLoginSuccess() {
    showNotification(`Welcome back, ${currentUser.fullName || currentUser.username}!`);
    document.getElementById('authLayout').style.setProperty('display', 'none', 'important');
    
    const appLayout = document.getElementById('appLayout');
    appLayout.style.display = 'flex';
    appLayout.style.removeProperty('display');

    document.getElementById('currentUserDisplay').textContent = currentUser.fullName || currentUser.username;

    // Show/Hide Admin menu
    const adminLink = document.getElementById('navAdminLink');
    if (currentUser.role === 'ADMIN') {
        adminLink.classList.remove('d-none');
    } else {
        adminLink.classList.add('d-none');
    }

    navigateTo('dashboardView');
}

function handleLogout() {
    currentUser = null;
    currentToken = null;
    document.getElementById('appLayout').style.setProperty('display', 'none', 'important');
    document.getElementById('authLayout').className = "d-flex align-items-center justify-content-center min-vh-100";
    
    // Clear forms
    document.getElementById('loginUsername').value = "";
    document.getElementById('loginPassword').value = "";

    showNotification("Logged out successfully");
}

// Dashboard Data Load and Graphs
function loadDashboardData() {
    document.getElementById('dashboardUserWelcome').textContent = currentUser.fullName || currentUser.username;

    let totalInterviews = 0;
    let avgScore = 0;
    let categoryAttempts = {};
    let categoryScores = {};
    let attemptsHistory = [];

    if (isBackendConnected) {
        // Here we would call REST services like:
        // fetch(`${API_BASE_URL}/scores/analysis`, { headers: { 'Authorization': `Bearer ${currentToken}` } })
        // For self-containment, we query client side logic which aligns with user's attempts in this browser
    }

    // Process from local storage attempts
    const interviews = JSON.parse(localStorage.getItem('interviews')).filter(i => i.username === currentUser.username && i.status === 'COMPLETED');
    const allQuestions = JSON.parse(localStorage.getItem('questions'));

    totalInterviews = interviews.length;

    if (totalInterviews > 0) {
        const scoreSum = interviews.reduce((sum, item) => sum + parseFloat(item.scorePercentage), 0);
        avgScore = Math.round(scoreSum / totalInterviews);

        // Group by category
        interviews.forEach(i => {
            if (!categoryAttempts[i.categoryName]) {
                categoryAttempts[i.categoryName] = 0;
                categoryScores[i.categoryName] = 0;
            }
            categoryAttempts[i.categoryName]++;
            categoryScores[i.categoryName] += parseFloat(i.scorePercentage);
        });

        // Determine weak/strong categories
        let bestScore = -1;
        let worstScore = 101;
        let strongCat = "N/A";
        let weakCat = "N/A";

        for (const cat in categoryAttempts) {
            const avg = categoryScores[cat] / categoryAttempts[cat];
            if (avg > bestScore) {
                bestScore = avg;
                strongCat = cat;
            }
            if (avg < worstScore) {
                worstScore = avg;
                weakCat = cat;
            }
        }

        document.getElementById('statStrongCategory').textContent = `${strongCat} (${Math.round(bestScore)}%)`;
        document.getElementById('statWeakCategory').textContent = `${weakCat} (${Math.round(worstScore)}%)`;
        
        let qual = "Average";
        if (avgScore >= 80) qual = "Placement Ready";
        else if (avgScore >= 60) qual = "Developing";
        else qual = "Needs Focus";
        document.getElementById('statAverageQuality').textContent = qual;
    } else {
        document.getElementById('statStrongCategory').textContent = "No Data";
        document.getElementById('statWeakCategory').textContent = "No Data";
        document.getElementById('statAverageQuality').textContent = "No Data";
    }

    document.getElementById('statTotalInterviews').textContent = totalInterviews;
    document.getElementById('statAverageScore').textContent = `${avgScore}%`;

    // Render Recommendations
    renderDashboardRecommendations(interviews);

    // Chart 1: Performance over time
    const chartLabels = interviews.map((i, idx) => `Round ${idx + 1}`);
    const chartData = interviews.map(i => parseFloat(i.scorePercentage));

    if (progressChartInstance) progressChartInstance.destroy();
    const ctx1 = document.getElementById('progressChart').getContext('2d');
    
    // Fallback labels if empty
    const labels = chartLabels.length > 0 ? chartLabels : ["No Attempts Yet"];
    const dataset = chartData.length > 0 ? chartData : [0];

    progressChartInstance = new Chart(ctx1, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Accuracy Score (%)',
                data: dataset,
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                borderWidth: 3,
                tension: 0.3,
                fill: true,
                pointBackgroundColor: '#4f46e5'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { min: 0, max: 100, grid: { color: 'rgba(255, 255, 255, 0.05)' } },
                x: { grid: { display: false } }
            }
        }
    });

    // Chart 2: Category distribution
    const categories = ["Java", "Python", "DBMS", "Operating Systems", "Computer Networks", "Aptitude", "HR"];
    const categoryData = categories.map(cat => {
        if (categoryAttempts[cat]) {
            return Math.round(categoryScores[cat] / categoryAttempts[cat]);
        }
        return 0;
    });

    if (topicChartInstance) topicChartInstance.destroy();
    const ctx2 = document.getElementById('topicAnalysisChart').getContext('2d');
    topicChartInstance = new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: categories,
            datasets: [{
                label: 'Score Percentage',
                data: categoryData,
                backgroundColor: ['#6366f1', '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899', '#ef4444'],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { min: 0, max: 100, grid: { color: 'rgba(255, 255, 255, 0.05)' } },
                x: { grid: { display: false } }
            }
        }
    });
}

function renderDashboardRecommendations(interviews) {
    const container = document.getElementById('recommendationContainer');
    container.innerHTML = "";

    if (interviews.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-muted">
                <i class="fa-solid fa-hourglass-start me-2"></i> No attempts found. Complete at least one Mock Interview to receive targeted learning tracks.
            </div>`;
        return;
    }

    // Look for lowest performing topic
    const categoryAttempts = {};
    const categoryScores = {};

    interviews.forEach(i => {
        if (!categoryAttempts[i.categoryName]) {
            categoryAttempts[i.categoryName] = 0;
            categoryScores[i.categoryName] = 0;
        }
        categoryAttempts[i.categoryName]++;
        categoryScores[i.categoryName] += parseFloat(i.scorePercentage);
    });

    let weakestCategory = null;
    let worstAvg = 101;

    for (const cat in categoryAttempts) {
        const avg = categoryScores[cat] / categoryAttempts[cat];
        if (avg < worstAvg) {
            worstAvg = avg;
            weakestCategory = cat;
        }
    }

    if (weakestCategory && worstAvg < 75) {
        container.innerHTML = `
            <div class="col-md-6 mb-3">
                <div class="card bg-transparent border-warning h-100">
                    <div class="card-body">
                        <h5 class="card-title text-warning"><i class="fa-solid fa-graduation-cap me-2"></i> Focus Area: ${weakestCategory}</h5>
                        <p class="card-text text-secondary small">Your average accuracy is ${Math.round(worstAvg)}%. We recommend reviewing key terms and complete 3 medium mock rounds in this topic.</p>
                    </div>
                </div>
            </div>
            <div class="col-md-6 mb-3">
                <div class="card bg-transparent border-indigo h-100">
                    <div class="card-body">
                        <h5 class="card-title text-indigo"><i class="fa-solid fa-chart-line me-2"></i> Placement Success Guide</h5>
                        <p class="card-text text-secondary small">Aim to push all categories above 75% accuracy. Focus on expanding technical detail, structure, and code definitions during explanations.</p>
                    </div>
                </div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div class="col-md-12">
                <div class="card bg-transparent border-success">
                    <div class="card-body">
                        <h5 class="card-title text-success"><i class="fa-solid fa-award me-2"></i> Excellent Performance!</h5>
                        <p class="card-text text-secondary mb-0">Your average metrics are strong (>75%). Continue running interviews on hard difficulty levels to stay sharp for placement interviews.</p>
                    </div>
                </div>
            </div>
        `;
    }
}

// Question Bank Filters
function initQuestionsFilters() {
    document.getElementById('questionSearchInput').addEventListener('input', loadQuestionsList);
    document.getElementById('questionCategorySelect').addEventListener('change', loadQuestionsList);
    document.getElementById('questionDifficultySelect').addEventListener('change', loadQuestionsList);

    document.getElementById('filterClearBtn').addEventListener('click', () => {
        document.getElementById('questionSearchInput').value = "";
        document.getElementById('questionCategorySelect').value = "";
        document.getElementById('questionDifficultySelect').value = "";
        loadQuestionsList();
    });
}

function loadQuestionsList() {
    const listContainer = document.getElementById('questionsListContainer');
    listContainer.innerHTML = "";

    const searchKeyword = document.getElementById('questionSearchInput').value.toLowerCase();
    const category = document.getElementById('questionCategorySelect').value;
    const difficulty = document.getElementById('questionDifficultySelect').value;

    const questions = JSON.parse(localStorage.getItem('questions'));

    const filtered = questions.filter(q => {
        const matchesKeyword = q.questionText.toLowerCase().includes(searchKeyword);
        const matchesCategory = !category || q.categoryName === category;
        const matchesDifficulty = !difficulty || q.difficulty === difficulty;
        return matchesKeyword && matchesCategory && matchesDifficulty;
    });

    if (filtered.length === 0) {
        listContainer.innerHTML = `
            <div class="glass-panel p-5 text-center text-muted">
                <i class="fa-solid fa-box-open fs-2 mb-3"></i>
                <p class="mb-0">No questions found matching the filter criteria.</p>
            </div>`;
        return;
    }

    filtered.forEach((q, idx) => {
        let diffClass = "badge-easy";
        if (q.difficulty === "MEDIUM") diffClass = "badge-medium";
        if (q.difficulty === "HARD") diffClass = "badge-hard";

        const card = document.createElement('div');
        card.className = "glass-panel p-4 glass-card-interactive";
        card.innerHTML = `
            <div class="d-flex justify-content-between align-items-start mb-2">
                <div>
                    <span class="badge badge-difficulty bg-secondary text-white me-2">${q.categoryName}</span>
                    <span class="badge badge-difficulty ${diffClass}">${q.difficulty}</span>
                </div>
                <small class="text-muted">ID: #${q.id}</small>
            </div>
            <h5 class="fs-5 mb-3">${q.questionText}</h5>
            <div class="collapse" id="collapseAns-${q.id}">
                <div class="border-top pt-3 mt-2 text-secondary small">
                    <strong class="text-primary d-block mb-1"><i class="fa-solid fa-key me-1"></i> Suggested AI Key Terms/Guidelines:</strong>
                    ${q.correctAnswerGuideline}
                </div>
            </div>
            <button class="btn btn-premium-outline btn-sm py-1 px-3 mt-1" type="button" data-bs-toggle="collapse" data-bs-target="#collapseAns-${q.id}">
                Toggle Suggested Terms
            </button>
        `;
        listContainer.appendChild(card);
    });
}

// Mock Interview Session Flow
function initInterviewSetup() {
    document.getElementById('startInterviewSessionBtn').addEventListener('click', () => {
        const category = document.getElementById('setupCategorySelect').value;
        const difficulty = document.getElementById('setupDifficultySelect').value;
        launchInterview(category, difficulty);
    });
}

function launchInterview(category, difficulty) {
    const questions = JSON.parse(localStorage.getItem('questions'));
    
    // Select 5 questions from this category
    let pool = questions.filter(q => q.categoryName === category && q.difficulty === difficulty);
    
    // Fallbacks if not enough difficulty matches
    if (pool.length < 5) {
        pool = questions.filter(q => q.categoryName === category);
    }
    if (pool.length < 5) {
        pool = questions;
    }

    // Shuffle and pick 5
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 5);

    // Setup active state
    activeInterviewSession.id = Date.now();
    activeInterviewSession.category = category;
    activeInterviewSession.difficulty = difficulty;
    activeInterviewSession.questions = selected;
    activeInterviewSession.currentIndex = 0;
    activeInterviewSession.answers = [];

    // Console Badges
    document.getElementById('consoleCategoryBadge').textContent = category;
    document.getElementById('consoleDifficultyBadge').textContent = difficulty;
    
    let diffClass = "badge-easy";
    if (difficulty === "MEDIUM") diffClass = "badge-medium";
    if (difficulty === "HARD") diffClass = "badge-hard";
    document.getElementById('consoleDifficultyBadge').className = `badge badge-difficulty ${diffClass}`;

    navigateTo('interviewConsoleView');
    loadInterviewQuestion();
}

function loadInterviewQuestion() {
    const index = activeInterviewSession.currentIndex;
    const q = activeInterviewSession.questions[index];

    document.getElementById('currentQuestionNumber').textContent = index + 1;
    document.getElementById('consoleQuestionText').textContent = q.questionText;
    document.getElementById('consoleAnswerInput').value = "";

    // Reset and start question timer (60 seconds)
    resetQuestionTimer();
}

function resetQuestionTimer() {
    clearInterval(activeInterviewSession.timer);
    activeInterviewSession.secondsLeft = 60;
    
    const timerText = document.getElementById('timerSeconds');
    const circle = document.getElementById('timerCircle');
    
    timerText.textContent = 60;
    circle.style.strokeDashoffset = 0;

    activeInterviewSession.timer = setInterval(() => {
        activeInterviewSession.secondsLeft--;
        timerText.textContent = activeInterviewSession.secondsLeft;

        // Animate SVG Stroke
        // Circ = 2 * PI * r = 2 * 3.1415 * 38 = 238.76
        const offset = 238.76 - (activeInterviewSession.secondsLeft / 60) * 238.76;
        circle.style.strokeDashoffset = offset;

        if (activeInterviewSession.secondsLeft <= 0) {
            clearInterval(activeInterviewSession.timer);
            showNotification("Time expired for this question. Auto-progressing...", "warning");
            submitConsoleAnswer();
        }
    }, 1000);
}

document.getElementById('consoleNextBtn').addEventListener('click', () => {
    submitConsoleAnswer();
});

function submitConsoleAnswer() {
    clearInterval(activeInterviewSession.timer);
    const text = document.getElementById('consoleAnswerInput').value.trim();

    activeInterviewSession.answers.push({
        questionId: activeInterviewSession.questions[activeInterviewSession.currentIndex].id,
        userAnswerText: text
    });

    activeInterviewSession.currentIndex++;

    if (activeInterviewSession.currentIndex < 5) {
        loadInterviewQuestion();
    } else {
        finishMockInterview();
    }
}

// Heuristic Evaluation Rules Engine
function evaluateSimulatedAnswers(category, difficulty, responses) {
    const questions = JSON.parse(localStorage.getItem('questions'));
    let totalScoreSum = 0;
    const answerDetails = [];

    responses.forEach(resp => {
        const q = questions.find(item => item.id === resp.questionId);
        const ans = resp.userAnswerText;
        const guideline = q.correctAnswerGuideline.toLowerCase();
        
        let relevance = 0;
        let completeness = 0;
        let accuracy = 0;
        
        if (ans.length > 0) {
            // Heuristics
            // Relevance: Guideline keyword overlaps
            const words = guideline.split(/\W+/).filter(w => w.length > 4);
            const matches = words.filter(w => ans.toLowerCase().includes(w)).length;
            relevance = 40;
            if (words.length > 0) {
                relevance += Math.round((matches / words.length) * 60);
            } else {
                relevance = 80;
            }
            relevance = Math.min(relevance, 100);

            // Completeness: word length
            const wc = ans.split(/\s+/).length;
            completeness = 30;
            if (wc > 60) completeness = 100;
            else if (wc > 30) completeness = 80;
            else if (wc > 15) completeness = 60;
            else completeness += wc * 2;

            // Accuracy
            accuracy = 30;
            if (relevance > 70 && completeness > 60) {
                accuracy = Math.round((relevance + completeness) / 2);
            } else {
                accuracy += matches * 12;
            }
            accuracy = Math.min(accuracy, 100);
        }

        const overall = Math.round((relevance + completeness + accuracy) / 3);
        totalScoreSum += overall;

        // Feedback statement
        let feedbackText = "";
        if (overall >= 80) {
            feedbackText = "Excellent answer. You articulated the definition and technical criteria clearly.";
        } else if (overall >= 50) {
            feedbackText = `Good response. Try adding details regarding: ${q.correctAnswerGuideline}`;
        } else {
            feedbackText = `Your answer was brief or off-topic. Study this: ${q.correctAnswerGuideline}`;
        }

        answerDetails.push({
            questionId: q.id,
            questionText: q.questionText,
            userAnswer: ans || "[No Answer Written]",
            correctAnswerGuideline: q.correctAnswerGuideline,
            relevanceScore: relevance,
            completenessScore: completeness,
            technicalAccuracyScore: accuracy,
            overallScore: overall,
            feedbackText: feedbackText
        });
    });

    const averagePercent = Math.round(totalScoreSum / 5);

    // AI summary bullets
    const strengths = [];
    const weaknesses = [];
    const recommendations = [
        `Review technical documentation for ${category}`,
        "Read questions carefully and cover definition, examples, and edge-cases",
        "Practice typing answers quickly within 60 seconds limit"
    ];

    if (averagePercent >= 75) {
        strengths.push("Excellent conceptual definitions", "Strong technical vocabulary");
        weaknesses.push("Minor structural formatting issues");
    } else {
        strengths.push("Solid foundation in basics");
        weaknesses.push("Short explanations with low detail density", "Gaps in terminology guideline matches");
    }

    return {
        interviewId: activeInterviewSession.id,
        categoryName: category,
        difficulty: difficulty,
        overallScorePercentage: averagePercent,
        overallFeedback: `You completed the ${category} (${difficulty}) interview. Your score is ${averagePercent}%, showing a ${averagePercent >= 75 ? 'strong' : 'developing'} capability.`,
        strengths: strengths,
        weaknesses: weaknesses,
        recommendations: recommendations,
        answerDetails: answerDetails
    };
}

function finishMockInterview() {
    showNotification("Generating AI Feedback Report...", "warning");
    const report = evaluateSimulatedAnswers(
        activeInterviewSession.category,
        activeInterviewSession.difficulty,
        activeInterviewSession.answers
    );

    // Store completed interview
    const interviews = JSON.parse(localStorage.getItem('interviews'));
    interviews.push({
        id: report.interviewId,
        username: currentUser.username,
        categoryName: report.categoryName,
        difficulty: report.difficulty,
        scorePercentage: report.overallScorePercentage,
        status: "COMPLETED",
        created_at: new Date().toLocaleDateString(),
        report: report
    });
    localStorage.setItem('interviews', JSON.stringify(interviews));

    // Update aggregated Topic Scores
    const scores = JSON.parse(localStorage.getItem('scores'));
    const scoreIdx = scores.findIndex(s => s.username === currentUser.username && s.categoryName === report.categoryName);
    if (scoreIdx >= 0) {
        const item = scores[scoreIdx];
        item.attempts++;
        item.scorePercentage = Math.round(((parseFloat(item.scorePercentage) * (item.attempts - 1)) + report.overallScorePercentage) / item.attempts);
    } else {
        scores.push({
            username: currentUser.username,
            categoryName: report.categoryName,
            scorePercentage: report.overallScorePercentage,
            attempts: 1
        });
    }
    localStorage.setItem('scores', JSON.stringify(scores));

    // Update local user leaderboard performance
    const leader = JSON.parse(localStorage.getItem('leaderboard'));
    const userRow = leader.find(l => l.username === currentUser.username);
    const userScores = scores.filter(s => s.username === currentUser.username);
    const avgSum = userScores.reduce((sum, s) => sum + s.scorePercentage, 0) / userScores.length;
    const attSum = userScores.reduce((sum, s) => sum + s.attempts, 0);

    if (userRow) {
        userRow.averageScore = Math.round(avgSum * 10) / 10;
        userRow.totalAttempts = attSum;
    } else {
        leader.push({
            username: currentUser.username,
            averageScore: Math.round(avgSum * 10) / 10,
            totalAttempts: attSum
        });
    }
    // Re-sort leaderboard
    leader.sort((a,b) => b.averageScore - a.averageScore);
    localStorage.setItem('leaderboard', JSON.stringify(leader));

    // Render report View
    renderEvaluationReport(report);
}

function renderEvaluationReport(report) {
    document.getElementById('reportOverallScore').textContent = `${report.overallScorePercentage}%`;
    document.getElementById('reportDifficultyBadge').textContent = report.difficulty;
    
    let diffClass = "badge-easy";
    if (report.difficulty === "MEDIUM") diffClass = "badge-medium";
    if (report.difficulty === "HARD") diffClass = "badge-hard";
    document.getElementById('reportDifficultyBadge').className = `badge badge-difficulty ${diffClass}`;

    document.getElementById('reportOverallFeedback').textContent = report.overallFeedback;

    // Strengths
    const strengthUl = document.getElementById('reportStrengthsList');
    strengthUl.innerHTML = "";
    report.strengths.forEach(s => {
        const li = document.createElement('li');
        li.className = "mb-1";
        li.innerHTML = `<i class="fa-solid fa-check-circle text-success me-2"></i> ${s}`;
        strengthUl.appendChild(li);
    });

    // Weaknesses
    const weakUl = document.getElementById('reportWeaknessesList');
    weakUl.innerHTML = "";
    report.weaknesses.forEach(w => {
        const li = document.createElement('li');
        li.className = "mb-1";
        li.innerHTML = `<i class="fa-solid fa-circle-exclamation text-danger me-2"></i> ${w}`;
        weakUl.appendChild(li);
    });

    // Questions details Accordion
    const accordion = document.getElementById('reportAnswersAccordion');
    accordion.innerHTML = "";

    report.answerDetails.forEach((ans, idx) => {
        const item = document.createElement('div');
        item.className = "accordion-item bg-transparent border-bottom py-2";
        item.innerHTML = `
            <h2 class="accordion-header" id="flush-heading-${idx}">
                <button class="accordion-button collapsed bg-transparent text-primary fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse-${idx}">
                    Q${idx+1}: ${ans.questionText} (Score: ${ans.overallScore}%)
                </button>
            </h2>
            <div id="flush-collapse-${idx}" class="accordion-collapse collapse" data-bs-parent="#reportAnswersAccordion">
                <div class="accordion-body text-secondary small">
                    <p><strong>Your Answer:</strong><br><span class="text-primary">${ans.userAnswer}</span></p>
                    <p class="border-top pt-2"><strong>AI Grading Breakdown:</strong><br>
                        Relevance: <span class="text-info">${ans.relevanceScore}%</span> | 
                        Completeness: <span class="text-warning">${ans.completenessScore}%</span> | 
                        Accuracy: <span class="text-danger">${ans.technicalAccuracyScore}%</span>
                    </p>
                    <p><strong>Suggested Terms:</strong><br><span class="text-success">${ans.correctAnswerGuideline}</span></p>
                    <p><strong>AI Suggestions:</strong><br>${ans.feedbackText}</p>
                </div>
            </div>
        `;
        accordion.appendChild(item);
    });

    // Setup Download PDF Button action
    document.getElementById('downloadPdfBtn').onclick = () => {
        downloadPdfReport(report);
    };

    navigateTo('reportView');
}

// Download PDF report
function downloadPdfReport(report) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Color Palette
    const primaryColor = [99, 102, 241]; // Indigo
    const textColor = [15, 23, 42]; // Slate
    const secondaryText = [71, 85, 105];

    // Header Bar
    doc.setFillColor(...primaryColor);
    doc.rect(0, 0, 210, 40, 'F');

    // Title
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("SMART PREP - AI FEEDBACK REPORT", 14, 25);

    // Metadata
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Attempted by: ${currentUser.fullName || currentUser.username}`, 14, 34);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 150, 34);

    // Summary Box
    doc.setTextColor(...textColor);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Evaluation Summary", 14, 55);

    doc.setDrawColor(226, 232, 240);
    doc.setFillColor(248, 250, 252);
    doc.rect(14, 60, 182, 35, 'FD');

    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Topic Category:", 20, 70);
    doc.setFont("helvetica", "normal");
    doc.text(report.categoryName, 60, 70);

    doc.setFont("helvetica", "bold");
    doc.text("Difficulty Level:", 20, 78);
    doc.setFont("helvetica", "normal");
    doc.text(report.difficulty, 60, 78);

    doc.setFont("helvetica", "bold");
    doc.text("Accuracy Score:", 20, 86);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(79, 70, 229);
    doc.text(`${report.overallScorePercentage}%`, 60, 86);
    doc.setTextColor(...textColor);

    // Strengths
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Key Strengths", 14, 110);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    let sy = 117;
    report.strengths.forEach(s => {
        doc.text(`• ${s}`, 18, sy);
        sy += 7;
    });

    // Weaknesses
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Areas for Improvement", 14, sy + 5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    let wy = sy + 12;
    report.weaknesses.forEach(w => {
        doc.text(`• ${w}`, 18, wy);
        wy += 7;
    });

    // Recommendations
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Learning Path Roadmap", 14, wy + 5);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    let ry = wy + 12;
    report.recommendations.forEach(r => {
        doc.text(`• ${r}`, 18, ry);
        ry += 7;
    });

    // Footer signature
    doc.setDrawColor(226, 232, 240);
    doc.line(14, ry + 15, 196, ry + 15);
    doc.setFontSize(9);
    doc.setTextColor(...secondaryText);
    doc.text("Smart Prep Platform - AI Engine. This report card evaluates language relevance and technical guideline match.", 14, ry + 22);

    doc.save(`SmartPrep_Report_${report.categoryName}_${report.difficulty}.pdf`);
    showNotification("Report downloaded as PDF successfully!");
}

// Interview Attempts History
function loadHistoryList() {
    const tbody = document.getElementById('historyTableBody');
    tbody.innerHTML = "";

    const interviews = JSON.parse(localStorage.getItem('interviews')).filter(i => i.username === currentUser.username);

    if (interviews.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    <i class="fa-solid fa-hourglass me-2"></i> No previous mock rounds found. Start your first session!
                </td>
            </tr>`;
        return;
    }

    interviews.reverse().forEach(i => {
        const date = i.created_at;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${date}</td>
            <td><strong>${i.categoryName}</strong></td>
            <td><span class="badge badge-difficulty bg-secondary">${i.difficulty}</span></td>
            <td><strong>${i.scorePercentage}%</strong></td>
            <td><span class="badge bg-success-subtle text-success">Completed</span></td>
            <td class="text-end">
                <button class="btn btn-premium-outline btn-sm py-1 px-3" onclick="viewHistoryReport(${i.id})">
                    <i class="fa-solid fa-file-invoice"></i> View Report
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

window.viewHistoryReport = function(interviewId) {
    const interviews = JSON.parse(localStorage.getItem('interviews'));
    const item = interviews.find(i => i.id == interviewId);
    if (item && item.report) {
        renderEvaluationReport(item.report);
    } else {
        showNotification("Feedback report could not be found", "error");
    }
};

// Global Leaderboard
function loadLeaderboard() {
    const tbody = document.getElementById('leaderboardTableBody');
    tbody.innerHTML = "";

    const leaderboard = JSON.parse(localStorage.getItem('leaderboard'));

    leaderboard.forEach((user, idx) => {
        const rank = idx + 1;
        let rankBadge = `<span class="rank-badge">${rank}</span>`;
        if (rank === 1) rankBadge = `<span class="rank-badge rank-gold"><i class="fa-solid fa-crown"></i></span>`;
        if (rank === 2) rankBadge = `<span class="rank-badge rank-silver">${rank}</span>`;
        if (rank === 3) rankBadge = `<span class="rank-badge rank-bronze">${rank}</span>`;

        const row = document.createElement('tr');
        if (currentUser && user.username === currentUser.username) {
            row.style.background = "rgba(99, 102, 241, 0.08)";
        }

        row.innerHTML = `
            <td>${rankBadge}</td>
            <td><strong>${user.username}</strong> ${user.username === currentUser.username ? '<span class="badge bg-indigo ms-1">You</span>' : ''}</td>
            <td>${user.totalAttempts} mock sessions</td>
            <td class="text-end fw-bold text-indigo fs-5">${user.averageScore}%</td>
        `;
        tbody.appendChild(row);
    });

    document.getElementById('leaderboardUpdateTime').textContent = `Updated: ${new Date().toLocaleTimeString()}`;
}

// Admin Panel operations
function initAdminForm() {
    const form = document.getElementById('adminQuestionForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('adminQuestionId').value;
        const categoryId = parseInt(document.getElementById('adminCategorySelect').value);
        const difficulty = document.getElementById('adminDifficultySelect').value;
        const questionText = document.getElementById('adminQuestionText').value.trim();
        const guideline = document.getElementById('adminQuestionGuideline').value.trim();

        const catNames = {
            1: "Java",
            2: "Python",
            3: "DBMS",
            4: "Operating Systems",
            5: "Computer Networks",
            6: "Aptitude",
            7: "HR"
        };

        const questions = JSON.parse(localStorage.getItem('questions'));

        if (id) {
            // Edit Question
            const idx = questions.findIndex(q => q.id == id);
            if (idx >= 0) {
                questions[idx] = {
                    id: parseInt(id),
                    categoryId: categoryId,
                    categoryName: catNames[categoryId],
                    difficulty: difficulty,
                    questionText: questionText,
                    correctAnswerGuideline: guideline
                };
                showNotification("Question updated successfully");
            }
        } else {
            // New Question
            const nextId = questions.length > 0 ? Math.max(...questions.map(q => q.id)) + 1 : 1;
            questions.push({
                id: nextId,
                categoryId: categoryId,
                categoryName: catNames[categoryId],
                difficulty: difficulty,
                questionText: questionText,
                correctAnswerGuideline: guideline
            });
            showNotification("Question added to repository successfully");
        }

        localStorage.setItem('questions', JSON.stringify(questions));
        resetAdminForm();
        loadAdminPanel();
    });

    document.getElementById('adminFormCancelBtn').addEventListener('click', () => {
        resetAdminForm();
    });
}

function resetAdminForm() {
    document.getElementById('adminQuestionId').value = "";
    document.getElementById('adminQuestionText').value = "";
    document.getElementById('adminQuestionGuideline').value = "";
    document.getElementById('adminFormSubmitBtn').textContent = "Save Question";
    document.getElementById('adminFormTitle').innerHTML = '<i class="fa-solid fa-plus-circle text-primary me-2"></i> Add Interview Question';
    document.getElementById('adminFormCancelBtn').classList.add('d-none');
}

function loadAdminPanel() {
    const users = JSON.parse(localStorage.getItem('users'));
    const questions = JSON.parse(localStorage.getItem('questions'));
    const interviews = JSON.parse(localStorage.getItem('interviews'));

    document.getElementById('adminTotalUsers').textContent = users.length;
    document.getElementById('adminTotalQuestions').textContent = questions.length;
    document.getElementById('adminTotalInterviews').textContent = interviews.length;

    // Load admin questions table
    const tbody = document.getElementById('adminQuestionsTableBody');
    tbody.innerHTML = "";

    questions.forEach(q => {
        let diffClass = "badge-easy";
        if (q.difficulty === "MEDIUM") diffClass = "badge-medium";
        if (q.difficulty === "HARD") diffClass = "badge-hard";

        const row = document.createElement('tr');
        row.innerHTML = `
            <td><div class="text-truncate" style="max-width: 280px;" title="${q.questionText}">${q.questionText}</div></td>
            <td><span class="small fw-semibold text-muted">${q.categoryName}</span></td>
            <td><span class="badge badge-difficulty ${diffClass}">${q.difficulty}</span></td>
            <td class="text-end">
                <button class="btn btn-premium-outline btn-sm py-1 px-2 me-1" onclick="editAdminQuestion(${q.id})" title="Edit"><i class="fa-solid fa-edit"></i></button>
                <button class="btn btn-premium btn-sm bg-danger py-1 px-2" onclick="deleteAdminQuestion(${q.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

window.editAdminQuestion = function(id) {
    const questions = JSON.parse(localStorage.getItem('questions'));
    const q = questions.find(item => item.id == id);
    
    if (q) {
        document.getElementById('adminQuestionId').value = q.id;
        document.getElementById('adminCategorySelect').value = q.categoryId;
        document.getElementById('adminDifficultySelect').value = q.difficulty;
        document.getElementById('adminQuestionText').value = q.questionText;
        document.getElementById('adminQuestionGuideline').value = q.correctAnswerGuideline;

        document.getElementById('adminFormSubmitBtn').textContent = "Update Question";
        document.getElementById('adminFormTitle').innerHTML = '<i class="fa-solid fa-edit text-warning me-2"></i> Edit Interview Question';
        document.getElementById('adminFormCancelBtn').classList.remove('d-none');
        
        // Scroll to form
        document.getElementById('adminFormTitle').scrollIntoView({ behavior: 'smooth' });
    }
};

window.deleteAdminQuestion = function(id) {
    if (confirm("Are you sure you want to delete this question?")) {
        let questions = JSON.parse(localStorage.getItem('questions'));
        questions = questions.filter(q => q.id != id);
        localStorage.setItem('questions', JSON.stringify(questions));
        showNotification("Question removed from repository", "danger");
        loadAdminPanel();
        resetAdminForm();
    }
};
