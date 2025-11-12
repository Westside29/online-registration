// Initialize localStorage with sample data if not exists
function initializeLocalStorage() {
    console.log("Initializing localStorage...");
    
    if (!localStorage.getItem('users')) {
        const defaultUsers = [
            { 
                id: 1, 
                name: 'Admin User', 
                email: 'admin@example.com', 
                password: 'admin123', 
                type: 'admin',
                createdAt: new Date().toISOString(),
                status: 'active'
            },
            { 
                id: 2, 
                name: 'Thapelo Student', 
                email: 'student@example.com', 
                password: 'student123', 
                type: 'student',
                createdAt: new Date().toISOString(),
                status: 'active'
            },
            { 
                id: 3, 
                name: 'Mr. Examiner', 
                email: 'examiner@example.com', 
                password: 'examiner123', 
                type: 'examiner',
                createdAt: new Date().toISOString(),
                status: 'active'
            }
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
        console.log("Default users created:", defaultUsers);
    }

    if (!localStorage.getItem('subjects')) {
        const defaultSubjects = [
            { 
                id: 1, 
                name: 'Algebra', 
                description: 'Algebra, Calculus, Geometry',
                createdAt: new Date().toISOString(),
                status: 'active'
            },
            { 
                id: 2, 
                name: 'Business Management', 
                description: 'Business, Plans, Finance',
                createdAt: new Date().toISOString(),
                status: 'active'
            },
            { 
                id: 3, 
                name: 'Web Design', 
                description: 'HTML, Java, Design',
                createdAt: new Date().toISOString(),
                status: 'active'
            }
        ];
        localStorage.setItem('subjects', JSON.stringify(defaultSubjects));
    }

    if (!localStorage.getItem('exams')) {
        const defaultExams = [
            { 
                id: 1, 
                title: 'Java Midterm Exam', 
                subjectId: 3,
                subjectName: 'Web Design',
                examinerId: 3,
                examinerName: 'Mr. Thokoane',
                duration: 60,
                passingMarks: 50,
                questions: [
                    { 
                        id: 1, 
                        text: 'What is 2+2?', 
                        type: 'multiple_choice',
                        options: ['3', '4', '5', '6'], 
                        correctAnswer: 1,
                        difficulty: 'easy',
                        marks: 5
                    },
                    { 
                        id: 2, 
                        text: 'Solve for x: 2x = 10', 
                        type: 'multiple_choice',
                        options: ['5', '10', '15', '20'], 
                        correctAnswer: 0,
                        difficulty: 'easy',
                        marks: 5
                    }
                ],
                totalQuestions: 2,
                totalMarks: 10,
                status: 'active',
                settings: {
                    shuffleQuestions: false,
                    shuffleOptions: false,
                    showResults: true,
                    allowRetake: false,
                    maxAttempts: 1
                },
                createdAt: new Date().toISOString(),
                scheduledFor: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
            },
            { 
                id: 2, 
                title: 'Web Basics - Design', 
                subjectId: 3,
                subjectName: 'Web Design',
                examinerId: 3,
                examinerName: 'Mr. Hlazi',
                duration: 30,
                passingMarks: 50,
                questions: [
                    { 
                        id: 1, 
                        text: 'What is Design?', 
                        type: 'multiple_choice',
                        options: ['Creating visual layouts', 'Writing code', 'Database management', 'Network security'], 
                        correctAnswer: 0,
                        difficulty: 'easy',
                        marks: 10
                    }
                ],
                totalQuestions: 1,
                totalMarks: 10,
                status: 'active',
                settings: {
                    shuffleQuestions: false,
                    shuffleOptions: false,
                    showResults: true,
                    allowRetake: false,
                    maxAttempts: 1
                },
                createdAt: new Date().toISOString(),
                scheduledFor: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
            }
        ];
        localStorage.setItem('exams', JSON.stringify(defaultExams));
    }

    if (!localStorage.getItem('results')) {
        const defaultResults = [
            {
                id: 1,
                studentId: 2,
                studentName: 'Thapelo Student',
                examId: 1,
                examTitle: 'Java Midterm Exam',
                score: 10,
                totalMarks: 10,
                totalQuestions: 2,
                percentage: 100,
                answers: [
                    { questionId: 1, selectedAnswer: 1, correct: true, marks: 5 },
                    { questionId: 2, selectedAnswer: 0, correct: true, marks: 5 }
                ],
                timeTaken: 15,
                date: new Date().toISOString(),
                evaluated: true,
                status: 'completed'
            },
            {
                id: 2,
                studentId: 2,
                studentName: 'Thapelo Student',
                examId: 2,
                examTitle: 'Web Basics - Design',
                score: 10,
                totalMarks: 10,
                totalQuestions: 1,
                percentage: 100,
                answers: [
                    { questionId: 1, selectedAnswer: 0, correct: true, marks: 10 }
                ],
                timeTaken: 8,
                date: new Date().toISOString(),
                evaluated: true,
                status: 'completed'
            }
        ];
        localStorage.setItem('results', JSON.stringify(defaultResults));
    }
}

// DOM Elements
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const heroRegisterBtn = document.getElementById('heroRegisterBtn');
const learnMoreBtn = document.getElementById('learnMoreBtn');
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const switchToRegister = document.getElementById('switchToRegister');
const switchToLogin = document.getElementById('switchToLogin');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const contactForm = document.getElementById('contactForm');
const dashboardContainer = document.getElementById('dashboardContainer');
const mainContent = document.querySelector('main');
const header = document.querySelector('header');
const footer = document.querySelector('footer');

// Modal functionality
function openModal(modal) {
    if (modal) modal.style.display = 'block';
}

function closeModal(modal) {
    if (modal) modal.style.display = 'none';
}

// Event Listeners for main page
if (loginBtn) loginBtn.addEventListener('click', () => openModal(loginModal));
if (registerBtn) registerBtn.addEventListener('click', () => openModal(registerModal));
if (heroRegisterBtn) heroRegisterBtn.addEventListener('click', () => openModal(registerModal));
if (learnMoreBtn) learnMoreBtn.addEventListener('click', () => {
    document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
});

if (switchToRegister) switchToRegister.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(loginModal);
    openModal(registerModal);
});

if (switchToLogin) switchToLogin.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal(registerModal);
    openModal(loginModal);
});

// Close modal when clicking on X
document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', function() {
        const modal = this.closest('.modal');
        closeModal(modal);
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === loginModal) closeModal(loginModal);
    if (e.target === registerModal) closeModal(registerModal);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact Form Handler
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const subject = document.getElementById('contactSubject').value;
        const message = document.getElementById('contactMessage').value;
        
        // In a real application, you would send this data to a server
        console.log('Contact form submitted:', { name, email, subject, message });
        
        showNotification('Thank you for your message! We will get back to you soon.', 'success');
        contactForm.reset();
    });
}

// User Registration
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        const userType = document.getElementById('registerUserType').value;
        const agreeTerms = document.getElementById('agreeTerms') ? document.getElementById('agreeTerms').checked : true;
        
        // Validation
        if (!agreeTerms) {
            showNotification('You must agree to the terms and conditions!', 'error');
            return;
        }

        if (password !== confirmPassword) {
            showNotification('Passwords do not match!', 'error');
            return;
        }
        
        if (password.length < 6) {
            showNotification('Password must be at least 6 characters long!', 'error');
            return;
        }
        
        // Check if user already exists
        const users = JSON.parse(localStorage.getItem('users'));
        const existingUser = users.find(user => user.email === email);
        
        if (existingUser) {
            showNotification('User with this email already exists!', 'error');
            return;
        }
        
        // Create new user
        const newUser = {
            id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
            name,
            email,
            password,
            type: userType,
            createdAt: new Date().toISOString(),
            status: 'active'
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        showNotification('Registration successful! Please login.', 'success');
        closeModal(registerModal);
        openModal(loginModal);
        registerForm.reset();
    });
}

// User Login - FIXED VERSION
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const userType = document.getElementById('userType').value;
        
        console.log("Login attempt:", { email, password, userType });
        
        // Find user
        const users = JSON.parse(localStorage.getItem('users'));
        const user = users.find(u => u.email === email && u.password === password && u.type === userType);
        
        if (user) {
            console.log("Login successful:", user);
            // Store current user in session
            sessionStorage.setItem('currentUser', JSON.stringify(user));
            
            // Redirect to appropriate dashboard - FIXED PATHS
            redirectToDashboard(user.type);
            
            closeModal(loginModal);
        } else {
            console.log("Login failed - no matching user found");
            showNotification('Invalid credentials or user type!', 'error');
        }
    });
}

// FIXED Redirect to dashboard based on user type
function redirectToDashboard(userType) {
    console.log("Redirecting to:", userType);
    
    switch(userType) {
        case 'admin':
            window.location.href = 'admin/admin-dashboard.html';
            break;
        case 'student':
            window.location.href = 'student/student-dashboard.html';
            break;
        case 'examiner':
            window.location.href = 'examiner/examiner-dashboard.html';
            break;
        default:
            showNotification('Unknown user type!', 'error');
    }
}

// Student Dashboard - FIXED VERSION
function loadStudentDashboard() {
    console.log("Loading student dashboard...");
    
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    
    // Security check
    if (!currentUser || currentUser.type !== 'student') {
        window.location.href = '../index.html';
        return;
    }

    const exams = JSON.parse(localStorage.getItem('exams')) || [];
    const results = JSON.parse(localStorage.getItem('results')) || [];
    const userResults = results.filter(r => r.studentId === currentUser.id);
    
    console.log("Student Dashboard Data:", {
        exams: exams.length,
        results: results.length,
        userResults: userResults.length,
        studentId: currentUser.id
    });

    // Check if dashboardContainer exists
    if (!dashboardContainer) {
        console.error("dashboardContainer not found in student dashboard!");
        return;
    }

    dashboardContainer.innerHTML = `
        <div class="dashboard-header">
            <h1>Student Dashboard</h1>
            <button id="logoutBtn" class="btn-secondary">Logout</button>
        </div>
        
        <div class="dashboard-stats">
            <div class="stat-card">
                <h3>${exams.length}</h3>
                <p>Available Exams</p>
            </div>
            <div class="stat-card">
                <h3>${userResults.length}</h3>
                <p>Exams Taken</p>
            </div>
            <div class="stat-card">
                <h3>${userResults.length > 0 ? Math.max(...userResults.map(r => r.percentage)) + '%' : 'N/A'}</h3>
                <p>Best Score</p>
            </div>
            <div class="stat-card">
                <h3>${userResults.length > 0 ? (userResults.reduce((sum, r) => sum + parseFloat(r.percentage), 0) / userResults.length).toFixed(1) + '%' : 'N/A'}</h3>
                <p>Average Score</p>
            </div>
        </div>
        
        <div class="dashboard-content">
            <div class="content-section">
                <h2>Available Exams</h2>
                <div class="exam-list">
                    ${exams.length > 0 ? exams.map(exam => {
                        const hasTaken = userResults.some(r => r.examId === exam.id);
                        return `
                            <div class="exam-card">
                                <h3>${exam.title}</h3>
                                <p><strong>Subject:</strong> ${exam.subjectName}</p>
                                <p><strong>Duration:</strong> ${exam.duration} minutes</p>
                                <p><strong>Questions:</strong> ${exam.questions ? exam.questions.length : 0}</p>
                                <p><strong>Total Marks:</strong> ${exam.totalMarks}</p>
                                <p><strong>Status:</strong> ${hasTaken ? 'Completed' : 'Available'}</p>
                                <button class="btn-primary" onclick="startExam(${exam.id})" ${hasTaken ? 'disabled' : ''}>
                                    ${hasTaken ? 'Exam Completed' : 'Start Exam'}
                                </button>
                            </div>
                        `;
                    }).join('') : '<p>No exams available at the moment.</p>'}
                </div>
            </div>
            
            <div class="content-section">
                <h2>Exam Results</h2>
                ${userResults.length > 0 ? `
                    <table class="exam-results-table">
                        <thead>
                            <tr>
                                <th>Exam</th>
                                <th>Score</th>
                                <th>Percentage</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${userResults.map(result => {
                                const status = result.percentage >= 50 ? 'Passed' : 'Failed';
                                const statusClass = result.percentage >= 50 ? 'passed' : 'failed';
                                return `
                                    <tr>
                                        <td>${result.examTitle}</td>
                                        <td>${result.score}/${result.totalQuestions}</td>
                                        <td>${result.percentage}%</td>
                                        <td><span class="status-badge ${statusClass}">${status}</span></td>
                                        <td>${new Date(result.date).toLocaleDateString()}</td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                ` : `
                    <div class="no-results">
                        <p>You haven't taken any exams yet.</p>
                        <p>Start by taking an available exam from the list above!</p>
                    </div>
                `}
            </div>
        </div>
    `;
    
    // Add event listener for logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
}

// Load Dashboard based on user type (for single-page version)
function loadDashboard(userType) {
    if (dashboardContainer) {
        dashboardContainer.style.display = 'block';
        
        switch(userType) {
            case 'admin':
                loadAdminDashboard();
                break;
            case 'student':
                loadStudentDashboard();
                break;
            case 'examiner':
                loadExaminerDashboard();
                break;
        }
    }
}

// Admin Dashboard (for single-page version)
function loadAdminDashboard() {
    const users = JSON.parse(localStorage.getItem('users'));
    const subjects = JSON.parse(localStorage.getItem('subjects'));
    const exams = JSON.parse(localStorage.getItem('exams'));
    
    dashboardContainer.innerHTML = `
        <div class="dashboard-header">
            <h1>Admin Dashboard</h1>
            <button id="logoutBtn" class="btn-secondary">Logout</button>
        </div>
        <div class="dashboard-stats">
            <div class="stat-card">
                <h3>${users.filter(u => u.type === 'student').length}</h3>
                <p>Students</p>
            </div>
            <div class="stat-card">
                <h3>${users.filter(u => u.type === 'examiner').length}</h3>
                <p>Examiners</p>
            </div>
            <div class="stat-card">
                <h3>${subjects.length}</h3>
                <p>Subjects</p>
            </div>
            <div class="stat-card">
                <h3>${exams.length}</h3>
                <p>Exams</p>
            </div>
        </div>
        <div class="dashboard-content">
            <div class="content-section">
                <h2>User Management</h2>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Type</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${users.map(user => `
                            <tr>
                                <td>${user.id}</td>
                                <td>${user.name}</td>
                                <td>${user.email}</td>
                                <td>${user.type}</td>
                                <td>
                                    <button class="btn-danger" onclick="deleteUser(${user.id})">Delete</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div class="content-section">
                <h2>Subject Management</h2>
                <button id="addSubjectBtn" class="btn-primary">Add Subject</button>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${subjects.map(subject => `
                            <tr>
                                <td>${subject.id}</td>
                                <td>${subject.name}</td>
                                <td>${subject.description}</td>
                                <td>
                                    <button class="btn-danger" onclick="deleteSubject(${subject.id})">Delete</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
    
    document.getElementById('logoutBtn').addEventListener('click', logout);
    document.getElementById('addSubjectBtn').addEventListener('click', showAddSubjectForm);
}

// Examiner Dashboard (for single-page version)
function loadExaminerDashboard() {
    const exams = JSON.parse(localStorage.getItem('exams'));
    const subjects = JSON.parse(localStorage.getItem('subjects'));
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    const userExams = exams.filter(e => e.examinerId === currentUser.id);
    
    dashboardContainer.innerHTML = `
        <div class="dashboard-header">
            <h1>Examiner Dashboard</h1>
            <button id="logoutBtn" class="btn-secondary">Logout</button>
        </div>
        <div class="dashboard-content">
            <div class="content-section">
                <h2>My Exams</h2>
                <button id="createExamBtn" class="btn-primary">Create New Exam</button>
                <div class="exam-list">
                    ${userExams.map(exam => `
                        <div class="exam-card">
                            <h3>${exam.title}</h3>
                            <p>Questions: ${exam.questions.length}</p>
                            <p>Duration: ${exam.duration} minutes</p>
                            <button class="btn-secondary" onclick="editExam(${exam.id})">Edit</button>
                            <button class="btn-danger" onclick="deleteExam(${exam.id})">Delete</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('logoutBtn').addEventListener('click', logout);
    document.getElementById('createExamBtn').addEventListener('click', showCreateExamForm);
}

// Logout function
function logout() {
    sessionStorage.removeItem('currentUser');
    // Redirect to main page for multi-page version
    if (window.location.pathname.includes('/admin/') || 
        window.location.pathname.includes('/student/') || 
        window.location.pathname.includes('/examiner/')) {
        window.location.href = '../index.html';
    } else {
        // For single-page version
        if (dashboardContainer) dashboardContainer.style.display = 'none';
        if (mainContent) mainContent.style.display = 'block';
        if (footer) footer.style.display = 'block';
        if (header) header.style.display = 'block';
    }
}

// Exam Functions
function startExam(examId) {
    if (confirm('Start this exam? Timer will begin.')) {
        sessionStorage.setItem('currentExam', examId);
        window.location.href = 'student/take-exam.html';
    }
}

// Notification System
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#d4edda' : '#f8d7da'};
        color: ${type === 'success' ? '#155724' : '#721c24'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'};
        border-radius: 5px;
        z-index: 1000;
        max-width: 300px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    `;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Placeholder functions for additional functionality
function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        const users = JSON.parse(localStorage.getItem('users'));
        const updatedUsers = users.filter(user => user.id !== userId);
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        loadAdminDashboard(); // Refresh the dashboard
    }
}

function deleteSubject(subjectId) {
    if (confirm('Are you sure you want to delete this subject?')) {
        const subjects = JSON.parse(localStorage.getItem('subjects'));
        const updatedSubjects = subjects.filter(subject => subject.id !== subjectId);
        localStorage.setItem('subjects', JSON.stringify(updatedSubjects));
        loadAdminDashboard(); // Refresh the dashboard
    }
}

function showAddSubjectForm() {
    const subjectName = prompt('Enter subject name:');
    if (subjectName) {
        const subjectDescription = prompt('Enter subject description:');
        const subjects = JSON.parse(localStorage.getItem('subjects'));
        const newSubject = {
            id: subjects.length + 1,
            name: subjectName,
            description: subjectDescription
        };
        subjects.push(newSubject);
        localStorage.setItem('subjects', JSON.stringify(subjects));
        loadAdminDashboard(); // Refresh the dashboard
    }
}

function editExam(examId) {
    alert(`Editing exam with ID: ${examId}`);
    // In a real implementation, this would open an exam editor
}

function deleteExam(examId) {
    if (confirm('Are you sure you want to delete this exam?')) {
        const exams = JSON.parse(localStorage.getItem('exams'));
        const updatedExams = exams.filter(exam => exam.id !== examId);
        localStorage.setItem('exams', JSON.stringify(updatedExams));
        loadExaminerDashboard(); // Refresh the dashboard
    }
}

function showCreateExamForm() {
    alert('Create exam form would appear here');
    // In a real implementation, this would show a form to create a new exam
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM loaded, initializing app...");
    initializeLocalStorage();
    
    // Check if user is already logged in (for single-page version)
    const currentUser = sessionStorage.getItem('currentUser');
    if (currentUser && dashboardContainer) {
        const user = JSON.parse(currentUser);
        if (mainContent) mainContent.style.display = 'none';
        if (footer) footer.style.display = 'none';
        if (header) header.style.display = 'none';
        loadDashboard(user.type);
    }
});

// Make functions globally available
window.redirectToDashboard = redirectToDashboard;
window.loadStudentDashboard = loadStudentDashboard;
window.loadDashboard = loadDashboard;
window.loadAdminDashboard = loadAdminDashboard;
window.loadExaminerDashboard = loadExaminerDashboard;
window.logout = logout;
window.startExam = startExam;
window.showNotification = showNotification;
window.deleteUser = deleteUser;
window.deleteSubject = deleteSubject;
window.showAddSubjectForm = showAddSubjectForm;
window.editExam = editExam;
window.deleteExam = deleteExam;
window.showCreateExamForm = showCreateExamForm;