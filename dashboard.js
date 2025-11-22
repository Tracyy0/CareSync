// ===================================
// CareSync Dashboard - Data Management
// ===================================

// In-memory storage (simulates database)
let patientData = null;
let appointments = [];
let medications = [];
let tasks = [];

// ===================================
// User Name Display
// ===================================

function displayUserName() {
    // Get user data from localStorage
    const userData = JSON.parse(localStorage.getItem('userData'));
    
    if (userData) {
        // Use fullName if available, otherwise use username, otherwise use firstName
        let displayName = 'User';
        
        if (userData.fullName) {
            displayName = userData.fullName;
        } else if (userData.username) {
            displayName = userData.username;
        } else if (userData.firstName) {
            displayName = userData.firstName;
        }
        
        // Update navigation with full name
        document.getElementById('userName').textContent = displayName;
        
        // Update welcome message with first name only
        const firstName = displayName.split(' ')[0];
        document.getElementById('welcomeName').textContent = firstName;
        
        // Update user avatar initials
        const userAvatar = document.querySelector('.user-avatar');
        const initials = getInitials(displayName);
        userAvatar.textContent = initials;
    }
}

// Helper function to get initials from name
function getInitials(name) {
    return name.split(' ')
        .map(word => word.charAt(0).toUpperCase())
        .join('')
        .slice(0, 2);
}

// ===================================
// Initialize Dashboard on Load
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    displayUserName(); // Display the logged-in user's name
    loadDashboardData();
    checkPatientProfile();
});

function loadDashboardData() {
    // In a real app, this would fetch from backend
    // For now, check if data exists in memory
    if (patientData) {
        displayPatientProfile();
        document.getElementById('mainDashboard').style.display = 'grid';
    }
    
    renderAppointments();
    renderMedications();
    renderTasks();
}

// ===================================
// Patient Profile Management
// ===================================

function checkPatientProfile() {
    if (!patientData) {
        document.getElementById('emptyPatientState').style.display = 'block';
        document.getElementById('patientInfo').style.display = 'none';
        document.getElementById('mainDashboard').style.display = 'none';
    } else {
        document.getElementById('emptyPatientState').style.display = 'none';
        document.getElementById('patientInfo').style.display = 'flex';
        document.getElementById('mainDashboard').style.display = 'grid';
        displayPatientProfile();
    }
}

function showAddPatientForm() {
    document.getElementById('patientModalTitle').textContent = 'Add Patient Profile';
    document.getElementById('patientForm').reset();
    document.getElementById('patientModal').style.display = 'block';
}

function editPatient() {
    if (patientData) {
        document.getElementById('patientModalTitle').textContent = 'Edit Patient Profile';
        document.getElementById('patientNameInput').value = patientData.name;
        document.getElementById('patientAge').value = patientData.age;
        document.getElementById('patientGender').value = patientData.gender;
        document.getElementById('patientCondition').value = patientData.condition;
        document.getElementById('patientEmergencyContact').value = patientData.emergency;
        document.getElementById('patientModal').style.display = 'block';
    }
}

function savePatient(event) {
    event.preventDefault();
    
    patientData = {
        name: document.getElementById('patientNameInput').value,
        age: document.getElementById('patientAge').value,
        gender: document.getElementById('patientGender').value,
        condition: document.getElementById('patientCondition').value,
        emergency: document.getElementById('patientEmergencyContact').value
    };
    
    displayPatientProfile();
    closePatientModal();
    
    // Show main dashboard
    document.getElementById('mainDashboard').style.display = 'grid';
    
    showNotification('Patient profile saved successfully!', 'success');
    return false;
}

function displayPatientProfile() {
    if (!patientData) return;
    
    const initial = patientData.name.charAt(0).toUpperCase();
    document.getElementById('patientAvatar').textContent = initial;
    document.getElementById('patientName').textContent = patientData.name;
    document.getElementById('patientBasicInfo').textContent = 
        `Age: ${patientData.age} • ${patientData.gender} • ${patientData.condition}`;
    document.getElementById('patientEmergency').textContent = 
        `Emergency Contact: ${patientData.emergency}`;
    
    document.getElementById('emptyPatientState').style.display = 'none';
    document.getElementById('patientInfo').style.display = 'flex';
}

function closePatientModal() {
    document.getElementById('patientModal').style.display = 'none';
}

// ===================================
// Appointments Management
// ===================================

function showAddAppointmentForm() {
    document.getElementById('appointmentModalTitle').textContent = 'Add Appointment';
    document.getElementById('appointmentForm').reset();
    document.getElementById('appointmentId').value = '';
    document.getElementById('appointmentModal').style.display = 'block';
}

function saveAppointment(event) {
    event.preventDefault();
    
    const appointmentId = document.getElementById('appointmentId').value;
    const appointment = {
        id: appointmentId || Date.now().toString(),
        type: document.getElementById('appointmentType').value,
        doctor: document.getElementById('appointmentDoctor').value,
        location: document.getElementById('appointmentLocation').value,
        date: document.getElementById('appointmentDate').value,
        time: document.getElementById('appointmentTime').value,
        assigned: document.getElementById('appointmentAssigned').value,
        status: document.getElementById('appointmentStatus').value
    };
    
    if (appointmentId) {
        // Edit existing
        const index = appointments.findIndex(a => a.id === appointmentId);
        if (index !== -1) {
            appointments[index] = appointment;
        }
    } else {
        // Add new
        appointments.push(appointment);
    }
    
    renderAppointments();
    closeAppointmentModal();
    showNotification('Appointment saved successfully!', 'success');
    return false;
}

function renderAppointments() {
    const container = document.getElementById('appointmentsList');
    
    if (appointments.length === 0) {
        container.innerHTML = '<div class="empty-state-small"><p>No appointments yet. Click "+ Add" to create one.</p></div>';
        return;
    }
    
    container.innerHTML = '';
    
    appointments.forEach(appt => {
        const statusClass = appt.status === 'confirmed' ? 'status-confirmed' : 'status-pending';
        const formattedDate = new Date(appt.date).toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'short', 
            day: 'numeric' 
        });
        
        const card = document.createElement('div');
        card.className = 'appointment-card';
        card.innerHTML = `
            <div class="card-header">
                <h4>${appt.type}</h4>
                <div class="card-actions">
                    <button class="btn-icon" onclick="editAppointment('${appt.id}')" title="Edit">✏️</button>
                    <button class="btn-icon" onclick="deleteAppointment('${appt.id}')" title="Delete">🗑️</button>
                </div>
            </div>
            <p>📍 ${appt.location} - ${appt.doctor}</p>
            <p>🕐 ${formattedDate} at ${appt.time}</p>
            <p>👤 Assigned to: ${appt.assigned}</p>
            <span class="status-badge ${statusClass}">${appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}</span>
        `;
        container.appendChild(card);
    });
}

function editAppointment(id) {
    const appointment = appointments.find(a => a.id === id);
    if (!appointment) return;
    
    document.getElementById('appointmentModalTitle').textContent = 'Edit Appointment';
    document.getElementById('appointmentId').value = appointment.id;
    document.getElementById('appointmentType').value = appointment.type;
    document.getElementById('appointmentDoctor').value = appointment.doctor;
    document.getElementById('appointmentLocation').value = appointment.location;
    document.getElementById('appointmentDate').value = appointment.date;
    document.getElementById('appointmentTime').value = appointment.time;
    document.getElementById('appointmentAssigned').value = appointment.assigned;
    document.getElementById('appointmentStatus').value = appointment.status;
    document.getElementById('appointmentModal').style.display = 'block';
}

function deleteAppointment(id) {
    if (confirm('Are you sure you want to delete this appointment?')) {
        appointments = appointments.filter(a => a.id !== id);
        renderAppointments();
        showNotification('Appointment deleted successfully!', 'success');
    }
}

function closeAppointmentModal() {
    document.getElementById('appointmentModal').style.display = 'none';
}

// ===================================
// Medications Management
// ===================================

function showAddMedicationForm() {
    document.getElementById('medicationModalTitle').textContent = 'Add Medication';
    document.getElementById('medicationForm').reset();
    document.getElementById('medicationId').value = '';
    document.getElementById('medicationModal').style.display = 'block';
}

function saveMedication(event) {
    event.preventDefault();
    
    const medicationId = document.getElementById('medicationId').value;
    const medication = {
        id: medicationId || Date.now().toString(),
        name: document.getElementById('medicationName').value,
        dosage: document.getElementById('medicationDosage').value,
        frequency: document.getElementById('medicationFrequency').value,
        time: document.getElementById('medicationTime').value,
        refillNeeded: document.getElementById('medicationRefill').checked,
        taken: false
    };
    
    if (medicationId) {
        // Edit existing
        const index = medications.findIndex(m => m.id === medicationId);
        if (index !== -1) {
            medications[index] = { ...medications[index], ...medication };
        }
    } else {
        // Add new
        medications.push(medication);
    }
    
    renderMedications();
    closeMedicationModal();
    showNotification('Medication saved successfully!', 'success');
    return false;
}

function renderMedications() {
    const container = document.getElementById('medicationsList');
    
    if (medications.length === 0) {
        container.innerHTML = '<div class="empty-state-small"><p>No medications yet. Click "+ Add" to create one.</p></div>';
        return;
    }
    
    container.innerHTML = '';
    
    medications.forEach(med => {
        const item = document.createElement('div');
        item.className = 'medication-item' + (med.refillNeeded ? ' med-urgent' : '');
        item.innerHTML = `
            <div class="med-info">
                <div class="med-header">
                    <p class="med-name">${med.name}</p>
                    <div class="card-actions">
                        <button class="btn-icon-small" onclick="editMedication('${med.id}')" title="Edit">✏️</button>
                        <button class="btn-icon-small" onclick="deleteMedication('${med.id}')" title="Delete">🗑️</button>
                    </div>
                </div>
                <p class="med-details">${med.dosage} - ${med.frequency} (${med.time})</p>
                ${med.refillNeeded ? '<span class="status-badge status-urgent">Refill Needed</span>' : ''}
            </div>
            <input type="checkbox" class="med-checkbox" ${med.taken ? 'checked' : ''} 
                   onchange="toggleMedication('${med.id}', this.checked)">
        `;
        container.appendChild(item);
    });
}

function toggleMedication(id, taken) {
    const medication = medications.find(m => m.id === id);
    if (medication) {
        medication.taken = taken;
        showNotification(taken ? 'Medication marked as taken!' : 'Medication unmarked', 'success');
    }
}

function editMedication(id) {
    const medication = medications.find(m => m.id === id);
    if (!medication) return;
    
    document.getElementById('medicationModalTitle').textContent = 'Edit Medication';
    document.getElementById('medicationId').value = medication.id;
    document.getElementById('medicationName').value = medication.name;
    document.getElementById('medicationDosage').value = medication.dosage;
    document.getElementById('medicationFrequency').value = medication.frequency;
    document.getElementById('medicationTime').value = medication.time;
    document.getElementById('medicationRefill').checked = medication.refillNeeded;
    document.getElementById('medicationModal').style.display = 'block';
}

function deleteMedication(id) {
    if (confirm('Are you sure you want to delete this medication?')) {
        medications = medications.filter(m => m.id !== id);
        renderMedications();
        showNotification('Medication deleted successfully!', 'success');
    }
}

function closeMedicationModal() {
    document.getElementById('medicationModal').style.display = 'none';
}

// ===================================
// Tasks Management
// ===================================

function showAddTaskForm() {
    document.getElementById('taskModalTitle').textContent = 'Add Care Task';
    document.getElementById('taskForm').reset();
    document.getElementById('taskId').value = '';
    document.getElementById('taskModal').style.display = 'block';
}

function saveTask(event) {
    event.preventDefault();
    
    const taskId = document.getElementById('taskId').value;
    const task = {
        id: taskId || Date.now().toString(),
        title: document.getElementById('taskTitle').value,
        description: document.getElementById('taskDescription').value,
        assigned: document.getElementById('taskAssigned').value,
        priority: document.getElementById('taskPriority').value,
        dueDate: document.getElementById('taskDueDate').value,
        completed: false
    };
    
    if (taskId) {
        // Edit existing
        const index = tasks.findIndex(t => t.id === taskId);
        if (index !== -1) {
            tasks[index] = { ...tasks[index], ...task };
        }
    } else {
        // Add new
        tasks.push(task);
    }
    
    renderTasks();
    closeTaskModal();
    showNotification('Task saved successfully!', 'success');
    return false;
}

function renderTasks() {
    const container = document.getElementById('tasksList');
    
    if (tasks.length === 0) {
        container.innerHTML = '<div class="empty-state-small"><p>No tasks yet. Click "+ Add" to create one.</p></div>';
        return;
    }
    
    container.innerHTML = '<div class="tasks-grid"></div>';
    const grid = container.querySelector('.tasks-grid');
    
    tasks.forEach(task => {
        const priorityClass = task.priority === 'urgent' ? 'task-urgent' : '';
        const completedClass = task.completed ? 'task-completed' : '';
        const statusBadge = task.completed ? 'status-confirmed' : 
                           task.priority === 'urgent' ? 'status-urgent' : 'status-pending';
        const statusText = task.completed ? 'Completed' : 
                          task.priority === 'urgent' ? 'Urgent' : 'Pending';
        
        const item = document.createElement('div');
        item.className = `task-item ${priorityClass} ${completedClass}`;
        item.innerHTML = `
            <div class="task-header">
                <h4>${task.title}</h4>
                <div class="card-actions">
                    <button class="btn-icon-small" onclick="editTask('${task.id}')" title="Edit">✏️</button>
                    <button class="btn-icon-small" onclick="deleteTask('${task.id}')" title="Delete">🗑️</button>
                </div>
            </div>
            <p>${task.description || 'No description'}</p>
            ${task.dueDate ? `<p class="task-due">📅 Due: ${new Date(task.dueDate).toLocaleDateString()}</p>` : ''}
            <div class="task-meta">
                <span class="status-badge ${statusBadge}">${statusText}</span>
                <span class="assigned-to">${task.assigned}</span>
            </div>
            <label class="task-complete-label">
                <input type="checkbox" ${task.completed ? 'checked' : ''} 
                       onchange="toggleTask('${task.id}', this.checked)">
                Mark as ${task.completed ? 'incomplete' : 'complete'}
            </label>
        `;
        grid.appendChild(item);
    });
}

function toggleTask(id, completed) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = completed;
        renderTasks();
        showNotification(completed ? 'Task marked as complete!' : 'Task marked as incomplete', 'success');
    }
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    
    document.getElementById('taskModalTitle').textContent = 'Edit Care Task';
    document.getElementById('taskId').value = task.id;
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDescription').value = task.description;
    document.getElementById('taskAssigned').value = task.assigned;
    document.getElementById('taskPriority').value = task.priority;
    document.getElementById('taskDueDate').value = task.dueDate;
    document.getElementById('taskModal').style.display = 'block';
}

function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(t => t.id !== id);
        renderTasks();
        showNotification('Task deleted successfully!', 'success');
    }
}

function closeTaskModal() {
    document.getElementById('taskModal').style.display = 'none';
}

// ===================================
// Modal Close on Outside Click
// ===================================

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}