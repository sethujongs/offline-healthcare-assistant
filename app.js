// Main Application Controller
class HealthScreeningApp {
    constructor() {
        this.healthAI = new OfflineHealthAssistant();
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadFromStorage();
        this.checkSystemStatus();
    }

    bindEvents() {
    // Main analysis button
    document.getElementById('analyzeBtn').addEventListener('click', () => {
        this.analyzeSymptoms();
    });

    // Clear form button
    document.getElementById('clearBtn').addEventListener('click', () => {
        this.clearForm();
    });

    // Health Education button
    document.getElementById('educationBtn').addEventListener('click', () => {
        this.showHealthEducation();
    });

    // Dashboard button
    document.getElementById('dashboardBtn').addEventListener('click', () => {
        this.showDashboard();
    });

    // Modal close button
    document.querySelector('.close-btn').addEventListener('click', () => {
        this.hideModal();
    });

    // Close modal when clicking outside
    document.getElementById('educationModal').addEventListener('click', (e) => {
        if (e.target.id === 'educationModal') {
            this.hideModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            this.hideModal();
        }
    });

    // Enter key support in symptoms field
    document.getElementById('symptomsInput').addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            this.analyzeSymptoms();
        }
    });
}
    analyzeSymptoms() {
        const formData = this.getFormData();
        
        if (!this.validateForm(formData)) {
            return;
        }

        this.showLoading();
        
        // Simulate processing delay for better UX
        setTimeout(() => {
            try {
                const results = this.healthAI.processHealthForm(formData);
                this.displayResults(results);
                this.saveToStorage(formData, results);
            } catch (error) {
                this.showError('Analysis failed: ' + error.message);
            } finally {
                this.hideLoading();
            }
        }, 1000);
    }

    getFormData() {
        return {
            symptoms: document.getElementById('symptomsInput').value.trim(),
            age: document.getElementById('patientAge').value ? 
                 parseInt(document.getElementById('patientAge').value) : null,
            pregnant: document.getElementById('isPregnant').checked,
            chronicConditions: document.getElementById('chronicConditions').value
                .split(',')
                .map(cond => cond.trim())
                .filter(cond => cond.length > 0)
        };
    }

    validateForm(formData) {
        if (!formData.symptoms || formData.symptoms.length < 10) {
            this.showError('Please describe your symptoms in more detail (minimum 10 characters)');
            return false;
        }

        if (formData.age && (formData.age < 1 || formData.age > 120)) {
            this.showError('Please enter a valid age between 1 and 120');
            return false;
        }

        return true;
    }

    displayResults(results) {
        this.showResultsSection();
        this.displayTriageResults(results.triage_assessment);
        this.displayConditionResults(results.symptom_analysis.possible_conditions);
        this.displayAdviceResults(results);
    }

    displayTriageResults(triage) {
        const triageElement = document.getElementById('triageResult');
        triageElement.className = `triage-card triiage-${triage.urgency_level.toLowerCase().replace('_', '-')}`;
        
        triageElement.innerHTML = `
            <h3 style="color: ${triage.color}; margin-bottom: 1rem;">
                ${this.getUrgencyIcon(triage.urgency_level)} ${triage.urgency_level}
            </h3>
            <p><strong>Risk Score:</strong> ${triage.risk_score}/10</p>
            <p><strong>Recommended Action:</strong> ${triage.recommended_action}</p>
            ${triage.emergency_signs.length > 0 ? `
                <div style="margin-top: 1rem;">
                    <strong>🚨 Emergency Signs Detected:</strong>
                    <ul style="margin-top: 0.5rem;">
                        ${triage.emergency_signs.map(sign => 
                            `<li>${sign.replace(/_/g, ' ').toUpperCase()}</li>`
                        ).join('')}
                    </ul>
                </div>
            ` : ''}
            ${triage.first_aid_advice.length > 0 ? `
                <div style="margin-top: 1rem;">
                    <strong>🩹 Immediate Advice:</strong>
                    <ul style="margin-top: 0.5rem;">
                        ${triage.first_aid_advice.map(advice => 
                            `<li>${advice}</li>`
                        ).join('')}
                    </ul>
                </div>
            ` : ''}
        `;
    }

    displayConditionResults(conditions) {
        const container = document.getElementById('conditionResults');
        
        if (conditions.length === 0) {
            container.innerHTML = `
                <h3>Possible Conditions</h3>
                <p>No specific conditions identified. Please consult a healthcare professional for proper evaluation.</p>
            `;
            return;
        }

        container.innerHTML = `
            <h3>Possible Conditions</h3>
            ${conditions.map(condition => `
                <div class="condition-item">
                    <h4>${condition.condition} 
                        <span class="condition-confidence">${Math.round(condition.confidence * 100)}% match</span>
                    </h4>
                    <p><strong>Matched Symptoms:</strong> ${condition.matched_symptoms.map(s => s.replace(/_/g, ' ')).join(', ')}</p>
                    <p><strong>Self-Care Advice:</strong> ${condition.advice}</p>
                    <p><strong>When to Seek Help:</strong> ${condition.when_to_seek_help}</p>
                </div>
            `).join('')}
        `;
    }

    displayAdviceResults(results) {
        const container = document.getElementById('adviceResults');
        const analysis = results.symptom_analysis;
        
        let adviceHTML = '<h3>Health Advice & Education</h3>';
        
        // Self-care recommendations
        if (analysis.self_care_recommendations.length > 0) {
            adviceHTML += `
                <div class="advice-item">
                    <h4>💡 Self-Care Recommendations</h4>
                    <ul>
                        ${analysis.self_care_recommendations.map(advice => 
                            `<li>${advice}</li>`
                        ).join('')}
                    </ul>
                </div>
            `;
        }
        
        // Health education
        if (analysis.health_education.length > 0) {
            adviceHTML += `
                <div class="advice-item">
                    <h4>📚 Health Education</h4>
                    ${analysis.health_education.map(edu => `
                        <div style="margin-bottom: 1rem;">
                            <strong>${edu.title}</strong>
                            <p>${edu.content}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        container.innerHTML = adviceHTML;
    }

    getUrgencyIcon(urgencyLevel) {
        const icons = {
            'EMERGENCY': '🚨',
            'URGENT': '⚠️',
            'ROUTINE': 'ℹ️',
            'SELF_CARE': '💚'
        };
        return icons[urgencyLevel] || '📋';
    }

    showResultsSection() {
        document.getElementById('resultsSection').classList.remove('hidden');
        // Smooth scroll to results
        document.getElementById('resultsSection').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }

    showLoading() {
        const btn = document.getElementById('analyzeBtn');
        const originalText = btn.textContent;
        btn.innerHTML = '⏳ Analyzing...';
        btn.disabled = true;
    }

    hideLoading() {
        const btn = document.getElementById('analyzeBtn');
        btn.innerHTML = 'Analyze Symptoms';
        btn.disabled = false;
    }

    showError(message) {
        alert('Error: ' + message); // In production, use a better notification system
    }

    clearForm() {
        document.getElementById('patientAge').value = '';
        document.getElementById('isPregnant').checked = false;
        document.getElementById('chronicConditions').value = '';
        document.getElementById('symptomsInput').value = '';
        document.getElementById('resultsSection').classList.add('hidden');
    }

    showDashboard() {
        // Simple dashboard implementation
        const sessions = this.healthAI.getScreeningHistory();
        const stats = this.calculateStats(sessions);
        
        const dashboardWindow = window.open('', '_blank');
        dashboardWindow.document.write(`
            <html>
                <head>
                    <title>Health Screening Dashboard</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 2rem; }
                        .stat-card { background: #f8f9fa; padding: 1rem; margin: 1rem 0; border-radius: 8px; }
                        .stat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
                    </style>
                </head>
                <body>
                    <h1>📊 Screening Dashboard</h1>
                    <div class="stat-grid">
                        <div class="stat-card">
                            <h3>Total Screenings</h3>
                            <p style="font-size: 2rem;">${stats.total}</p>
                        </div>
                        <div class="stat-card">
                            <h3>Emergency Cases</h3>
                            <p style="font-size: 2rem; color: red;">${stats.emergency}</p>
                        </div>
                        <div class="stat-card">
                            <h3>Most Common Symptom</h3>
                            <p style="font-size: 1.5rem;">${stats.commonSymptom}</p>
                        </div>
                    </div>
                    <button onclick="window.print()">Print Report</button>
                    <button onclick="window.close()">Close</button>
                </body>
            </html>
        `);
    }

    calculateStats(sessions) {
        // Basic statistics calculation
        return {
            total: sessions.length,
            emergency: sessions.filter(s => s.triage_result === 'EMERGENCY').length,
            commonSymptom: 'Fever' // Simplified for demo
        };
    }

    showModal() {
        document.getElementById('educationModal').classList.remove('hidden');
    }

    hideModal() {
        document.getElementById('educationModal').classList.add('hidden');
    }

    saveToStorage(formData, results) {
        const session = {
            timestamp: new Date().toISOString(),
            formData: formData,
            results: results
        };
        
        let history = JSON.parse(localStorage.getItem('screeningHistory') || '[]');
        history.push(session);
        localStorage.setItem('screeningHistory', JSON.stringify(history));
    }

    loadFromStorage() {
        // Load any previously saved data
        const savedData = localStorage.getItem('appState');
        if (savedData) {
            // Implement state restoration if needed
        }
    }

    checkSystemStatus() {
        // Check if browser supports required features
        if (!window.indexedDB) {
            this.showError('Your browser does not support local storage features. Please use a modern browser.');
        }
        
        // Check storage availability
        try {
            localStorage.setItem('test', 'test');
            localStorage.removeItem('test');
        } catch (e) {
            this.showError('Local storage is full or disabled. Some features may not work.');
        }
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.healthApp = new HealthScreeningApp();
    console.log('🏥 Offline Health Assistant initialized');
});

// Service Worker for offline functionality (optional enhancement)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(() => console.log('Service Worker registered'))
        .catch(err => console.log('Service Worker registration failed: ', err));
}

showHealthEducation()
    const educationContent = document.getElementById('educationContent');
    const healthEducation = this.healthAI.knowledge_base.health_education;
    
    educationContent.innerHTML = Object.values(healthEducation).map(edu => `
        <div class="education-item">
            <h3>${edu.title}</h3>
            <p>${edu.content}</p>
            ${edu.risk_factors && edu.risk_factors.length > 0 ? `
                <div style="margin-top: 0.5rem;">
                    <strong>Risk Factors:</strong>
                    <p>${edu.risk_factors.map(factor => factor.replace(/_/g, ' ')).join(', ')}</p>
                </div>
            ` : ''}
            ${edu.warning_signs && edu.warning_signs.length > 0 ? `
                <div style="margin-top: 0.5rem;">
                    <strong>Warning Signs:</strong>
                    <p>${edu.warning_signs.map(sign => sign.replace(/_/g, ' ')).join(', ')}</p>
                </div>
            ` : ''}
        </div>
    `).join('');
    
    this.showModal();


showModal() {
    document.getElementById('educationModal').classList.remove('hidden');
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
}

hideModal() {
    document.getElementById('educationModal').classList.add('hidden');
    // Restore background scrolling
    document.body.style.overflow = 'auto';
}