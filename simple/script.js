class AttendanceManager {
    constructor() {
        this.students = new Set();
        this.attendanceRecords = {};
        this.currentUser = null;
        this.loadData();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setDefaultDate();
    }

    setupEventListeners() {
        // Login
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.login();
        });

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logout();
        });

        // Menu buttons
        document.querySelectorAll('.menu-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const menu = btn.dataset.menu;
                this.showPanel(menu);
            });
        });

        // Add Student
        document.getElementById('addStudentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addStudent();
        });

        // Remove Student
        document.getElementById('removeStudentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.removeStudent();
        });

        // Mark Attendance
        document.getElementById('markAttendanceForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.markAttendance();
        });

        // Daily Report
        document.getElementById('dailyReportForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.showDailyReport();
        });

        // Monthly Report
        document.getElementById('monthlyReportForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.showMonthlyReport();
        });
    }

    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('attendanceDate').value = today;
        document.getElementById('reportDate').value = today;
        document.getElementById('reportMonth').value = today.slice(0, 7);
    }

    login() {
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        if (!username || !password) {
            alert('Please enter username and password');
            return;
        }

        this.currentUser = username;
        document.getElementById('teacherName').textContent = `Welcome, ${username}`;
        this.showPage('dashboardPage');
        document.getElementById('loginForm').reset();
    }

    logout() {
        this.currentUser = null;
        this.showPage('loginPage');
        this.updateRemoveStudentSelect();
    }

    showPage(pageId) {
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
        document.getElementById(pageId).classList.add('active');
    }

    showPanel(panelId) {
        document.querySelectorAll('.content-panel').forEach(panel => panel.classList.remove('active'));
        document.getElementById(panelId).classList.add('active');

        if (panelId === 'markAttendance') {
            this.updateStudentCheckboxes();
        } else if (panelId === 'viewStudents') {
            this.displayStudentsList();
        }
    }

    addStudent() {
        const name = document.getElementById('studentName').value.trim();
        const messageEl = document.getElementById('addStudentMessage');

        if (!name) {
            this.showMessage(messageEl, 'Please enter a student name', 'error');
            return;
        }

        if (this.students.has(name)) {
            this.showMessage(messageEl, `Student '${name}' is already in the roster`, 'error');
            return;
        }

        this.students.add(name);
        this.saveData();
        this.updateRemoveStudentSelect();
        this.showMessage(messageEl, `Student '${name}' added successfully`, 'success');
        document.getElementById('studentName').value = '';
    }

    removeStudent() {
        const select = document.getElementById('removeStudentSelect');
        const name = select.value;
        const messageEl = document.getElementById('removeStudentMessage');

        if (!name) {
            this.showMessage(messageEl, 'Please select a student', 'error');
            return;
        }

        this.students.delete(name);
        // Remove from all attendance records
        Object.keys(this.attendanceRecords).forEach(date => {
            this.attendanceRecords[date].delete(name);
        });
        this.saveData();
        this.updateRemoveStudentSelect();
        this.showMessage(messageEl, `Student '${name}' removed successfully`, 'success');
    }

    markAttendance() {
        const date = document.getElementById('attendanceDate').value;
        const messageEl = document.getElementById('markAttendanceMessage');
        const checkboxes = document.querySelectorAll('#studentCheckboxes input[type="checkbox"]:checked');
        const presentStudents = new Set(Array.from(checkboxes).map(cb => cb.value));

        if (presentStudents.size === 0) {
            this.showMessage(messageEl, 'Please select at least one student', 'error');
            return;
        }

        this.attendanceRecords[date] = presentStudents;
        this.saveData();
        this.showMessage(messageEl, `Attendance recorded for ${date}`, 'success');
        setTimeout(() => {
            document.getElementById('markAttendanceForm').reset();
            this.setDefaultDate();
        }, 1000);
    }

    showDailyReport() {
        const date = document.getElementById('reportDate').value;
        const contentEl = document.getElementById('dailyReportContent');

        if (!this.attendanceRecords[date]) {
            contentEl.innerHTML = '<p style="color: #999;">No attendance record found for this date.</p>';
            return;
        }

        const presentStudents = Array.from(this.attendanceRecords[date]).sort();
        const absentStudents = Array.from(this.students)
            .filter(s => !this.attendanceRecords[date].has(s))
            .sort();

        let html = `
            <div class="report-section">
                <h4>Daily Report for ${date}</h4>
                <p><strong>Total Students:</strong> ${this.students.size}</p>
            </div>

            <div class="report-section">
                <h4>✓ Present (${presentStudents.length})</h4>
                <ul class="report-list">
                    ${presentStudents.map(s => `<li>${s}</li>`).join('')}
                </ul>
            </div>

            <div class="report-section">
                <h4>✗ Absent (${absentStudents.length})</h4>
                <ul class="report-list">
                    ${absentStudents.map(s => `<li>${s}</li>`).join('')}
                </ul>
            </div>
        `;

        contentEl.innerHTML = html;
    }

    showMonthlyReport() {
        const yearMonth = document.getElementById('reportMonth').value;
        const contentEl = document.getElementById('monthlyReportContent');

        const monthDates = Object.keys(this.attendanceRecords)
            .filter(date => date.startsWith(yearMonth))
            .sort();

        if (monthDates.length === 0) {
            contentEl.innerHTML = '<p style="color: #999;">No attendance records found for this month.</p>';
            return;
        }

        const sortedStudents = Array.from(this.students).sort();

        let tableHtml = `
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Student Name</th>
                        <th>Days Present</th>
                        <th>Days Absent</th>
                        <th>Attendance %</th>
                    </tr>
                </thead>
                <tbody>
        `;

        sortedStudents.forEach(student => {
            let daysPresent = 0;
            monthDates.forEach(date => {
                if (this.attendanceRecords[date].has(student)) {
                    daysPresent++;
                }
            });

            const totalDays = monthDates.length;
            const daysAbsent = totalDays - daysPresent;
            const percentage = ((daysPresent / totalDays) * 100).toFixed(1);

            tableHtml += `
                <tr>
                    <td>${student}</td>
                    <td>${daysPresent}</td>
                    <td>${daysAbsent}</td>
                    <td>${percentage}%</td>
                </tr>
            `;
        });

        tableHtml += `
                </tbody>
            </table>
        `;

        contentEl.innerHTML = tableHtml;
    }

    displayStudentsList() {
        const listEl = document.getElementById('studentsList');
        const students = Array.from(this.students).sort();

        if (students.length === 0) {
            listEl.innerHTML = '<p style="color: #999;">No students added yet.</p>';
            return;
        }

        listEl.innerHTML = students.map(student => `
            <div class="student-card">
                <h4>${student}</h4>
                <p>📋 Active Student</p>
            </div>
        `).join('');
    }

    updateStudentCheckboxes() {
        const container = document.getElementById('studentCheckboxes');
        const students = Array.from(this.students).sort();

        if (students.length === 0) {
            container.innerHTML = '<p style="color: #999;">No students in the roster. Add students first.</p>';
            return;
        }

        const date = document.getElementById('attendanceDate').value;
        const presentSet = this.attendanceRecords[date] || new Set();

        container.innerHTML = students.map(student => `
            <label>
                <input type="checkbox" value="${student}" ${presentSet.has(student) ? 'checked' : ''}>
                ${student}
            </label>
        `).join('');
    }

    updateRemoveStudentSelect() {
        const select = document.getElementById('removeStudentSelect');
        const students = Array.from(this.students).sort();

        select.innerHTML = '<option value="">Choose a student...</option>';
        students.forEach(student => {
            const option = document.createElement('option');
            option.value = student;
            option.textContent = student;
            select.appendChild(option);
        });
    }

    showMessage(element, message, type) {
        element.textContent = message;
        element.className = `message ${type}`;
        setTimeout(() => {
            element.className = 'message';
        }, 4000);
    }

    saveData() {
        const data = {
            students: Array.from(this.students),
            attendanceRecords: {}
        };
        Object.keys(this.attendanceRecords).forEach(date => {
            data.attendanceRecords[date] = Array.from(this.attendanceRecords[date]);
        });
        localStorage.setItem('attendanceData', JSON.stringify(data));
    }

    loadData() {
        const data = JSON.parse(localStorage.getItem('attendanceData') || '{}');
        if (data.students) {
            this.students = new Set(data.students);
        }
        if (data.attendanceRecords) {
            Object.keys(data.attendanceRecords).forEach(date => {
                this.attendanceRecords[date] = new Set(data.attendanceRecords[date]);
            });
        }
    }
}

// Initialize the app
const app = new AttendanceManager();
