// Offline Health AI Engine
class HealthKnowledgeBase {
    constructor() {
        this.symptoms_db = this.initializeSymptoms();
        this.conditions_db = this.initializeConditions();
        this.first_aid_advice = this.initializeFirstAid();
        this.health_education = this.initializeHealthEducation();
    }

    initializeSymptoms() {
        return {
            'fever': { severity: 2, urgency: 'medium', related_conditions: ['flu', 'infection'] },
            'headache': { severity: 1, urgency: 'low', related_conditions: ['migraine', 'tension'] },
            'cough': { severity: 1, urgency: 'low', related_conditions: ['cold', 'flu', 'bronchitis'] },
            'chest_pain': { severity: 4, urgency: 'high', related_conditions: ['heart_attack', 'angina'] },
            'shortness_of_breath': { severity: 4, urgency: 'high', related_conditions: ['asthma', 'pneumonia'] },
            'abdominal_pain': { severity: 3, urgency: 'medium', related_conditions: ['appendicitis', 'food_poisoning'] },
            'vomiting': { severity: 2, urgency: 'medium', related_conditions: ['food_poisoning', 'migraine'] },
            'dizziness': { severity: 2, urgency: 'medium', related_conditions: ['dehydration', 'low_bp'] },
            'fatigue': { severity: 1, urgency: 'low', related_conditions: ['anemia', 'thyroid'] },
            'sore_throat': { severity: 1, urgency: 'low', related_conditions: ['cold', 'flu'] },
            'runny_nose': { severity: 1, urgency: 'low', related_conditions: ['cold', 'allergies'] },
            'body_aches': { severity: 2, urgency: 'low', related_conditions: ['flu', 'infection'] },
            'nausea': { severity: 2, urgency: 'medium', related_conditions: ['food_poisoning', 'migraine'] }
        };
    }

    initializeConditions() {
        return {
            'common_cold': {
                symptoms: ['cough', 'runny_nose', 'sore_throat', 'sneezing'],
                severity: 1,
                self_care_advice: 'Rest, hydrate, use saline nasal spray, gargle with warm salt water',
                when_to_seek_help: 'If fever >102°F or symptoms last >10 days'
            },
            'flu': {
                symptoms: ['fever', 'body_aches', 'headache', 'fatigue', 'cough'],
                severity: 2,
                self_care_advice: 'Rest, fluids, over-the-counter fever reducers, stay home to prevent spread',
                when_to_seek_help: 'Difficulty breathing, chest pain, persistent vomiting'
            },
            'dehydration': {
                symptoms: ['thirst', 'dry_mouth', 'fatigue', 'dizziness'],
                severity: 2,
                self_care_advice: 'Drink water, oral rehydration solution, avoid caffeine',
                when_to_seek_help: 'No urine for 8+ hours, extreme weakness, confusion'
            },
            'migraine': {
                symptoms: ['headache', 'nausea', 'sensitivity_to_light'],
                severity: 2,
                self_care_advice: 'Rest in dark room, cold compress, stay hydrated',
                when_to_seek_help: 'Sudden severe headache, headache with fever'
            },
            'bronchitis': {
                symptoms: ['cough', 'fatigue', 'shortness_of_breath', 'chest_discomfort'],
                severity: 2,
                self_care_advice: 'Rest, humidifier, stay hydrated, avoid irritants',
                when_to_seek_help: 'High fever, bloody mucus, severe shortness of breath'
            }
        };
    }

    initializeFirstAid() {
        return {
            'fever': 'Use cool compresses, stay hydrated, take fever reducers if appropriate, monitor temperature',
            'headache': 'Rest in quiet room, apply cold compress, stay hydrated, consider over-the-counter pain relief',
            'cough': 'Stay hydrated, use honey in warm water, use humidifier, avoid irritants',
            'chest_pain': 'Sit down and rest, loosen tight clothing, call emergency services immediately',
            'shortness_of_breath': 'Sit upright, stay calm, use prescribed inhaler if available, seek immediate help',
            'abdominal_pain': 'Rest, avoid solid foods, sip clear fluids, apply warm compress',
            'vomiting': 'Sip clear fluids, avoid solid foods, rest, use BRAT diet when improving',
            'dizziness': 'Sit or lie down immediately, avoid sudden movements, stay hydrated'
        };
    }

    initializeHealthEducation() {
        return {
            'hypertension_prevention': {
                title: 'Preventing High Blood Pressure',
                content: 'Reduce salt intake, exercise regularly, maintain healthy weight, limit alcohol, manage stress',
                risk_factors: ['family_history', 'obesity', 'smoking', 'stress']
            },
            'diabetes_management': {
                title: 'Managing Diabetes',
                content: 'Monitor blood sugar, balanced diet, regular exercise, medication adherence, regular check-ups',
                warning_signs: ['excessive_thirst', 'frequent_urination', 'blurred_vision', 'fatigue']
            },
            'respiratory_health': {
                title: 'Respiratory Health Tips',
                content: 'Avoid smoking, exercise regularly, practice good hygiene, get vaccinated, avoid pollutants',
                risk_factors: ['smoking', 'pollution', 'allergies', 'weak_immune_system']
            }
        };
    }
}

class TriageEngine {
    constructor(knowledge_base) {
        this.kb = knowledge_base;
    }

    assess_urgency(symptoms, patient_info) {
        let risk_score = 0;
        let emergency_signs = [];
        let advice = [];

        // Calculate risk based on symptoms
        symptoms.forEach(symptom => {
            if (this.kb.symptoms_db[symptom]) {
                const symptom_data = this.kb.symptoms_db[symptom];
                risk_score += symptom_data.severity;
                if (symptom_data.urgency === 'high') {
                    emergency_signs.push(symptom);
                }
            }
        });

        // Adjust for patient factors
        if (patient_info.age > 60) risk_score += 1;
        if (patient_info.pregnant) risk_score += 2;
        if (patient_info.chronic_conditions) {
            risk_score += patient_info.chronic_conditions.length;
        }

        // Determine urgency level
        let urgency, action, color;
        if (risk_score >= 8 || emergency_signs.length > 0) {
            urgency = 'EMERGENCY';
            action = 'Seek immediate medical attention - Call emergency services';
            color = '#e74c3c';
        } else if (risk_score >= 5) {
            urgency = 'URGENT';
            action = 'See healthcare provider within 24 hours';
            color = '#f39c12';
        } else if (risk_score >= 3) {
            urgency = 'ROUTINE';
            action = 'Schedule appointment when convenient';
            color = '#3498db';
        } else {
            urgency = 'SELF_CARE';
            action = 'Self-care measures recommended';
            color = '#27ae60';
        }

        return {
            urgency_level: urgency,
            risk_score: risk_score,
            emergency_signs: emergency_signs,
            recommended_action: action,
            first_aid_advice: this.get_first_aid_advice(symptoms),
            color: color
        };
    }

    get_first_aid_advice(symptoms) {
        return symptoms
            .filter(symptom => this.kb.first_aid_advice[symptom])
            .map(symptom => `${symptom.replace(/_/g, ' ').toUpperCase()}: ${this.kb.first_aid_advice[symptom]}`);
    }
}

class SymptomAnalyzer {
    constructor(knowledge_base) {
        this.kb = knowledge_base;
    }

    analyze_symptoms(symptoms_text, additional_info = null) {
        const symptoms_list = this.extract_symptoms(symptoms_text);
        const possible_conditions = this.match_conditions(symptoms_list);

        return {
            identified_symptoms: symptoms_list,
            possible_conditions: possible_conditions,
            health_education: this.get_relevant_education(symptoms_list),
            self_care_recommendations: this.get_self_care_advice(symptoms_list)
        };
    }

    extract_symptoms(text) {
        const symptoms = [];
        const text_lower = text.toLowerCase();
        
        Object.keys(this.kb.symptoms_db).forEach(symptom => {
            const symptom_pattern = symptom.replace(/_/g, ' ');
            if (text_lower.includes(symptom_pattern)) {
                symptoms.push(symptom);
            }
        });

        return symptoms;
    }

    match_conditions(symptoms) {
        const matched_conditions = [];

        Object.entries(this.kb.conditions_db).forEach(([condition, data]) => {
            const symptom_overlap = symptoms.filter(symptom => 
                data.symptoms.includes(symptom)
            );
            
            if (symptom_overlap.length > 0) {
                const confidence = symptom_overlap.length / data.symptoms.length;
                if (confidence > 0.3) {
                    matched_conditions.push({
                        condition: condition.replace(/_/g, ' ').toUpperCase(),
                        confidence: Math.round(confidence * 100) / 100,
                        matched_symptoms: symptom_overlap,
                        advice: data.self_care_advice,
                        when_to_seek_help: data.when_to_seek_help
                    });
                }
            }
        });

        return matched_conditions.sort((a, b) => b.confidence - a.confidence).slice(0, 3);
    }

    get_relevant_education(symptoms) {
        const education = [];
        
        Object.values(this.kb.health_education).forEach(edu => {
            if (symptoms.some(symptom => edu.risk_factors.includes(symptom))) {
                education.push(edu);
            }
        });

        return education.slice(0, 2);
    }

    get_self_care_advice(symptoms) {
        return symptoms
            .filter(symptom => this.kb.first_aid_advice[symptom])
            .map(symptom => this.kb.first_aid_advice[symptom]);
    }
}

class LocalStorageManager {
    constructor() {
        this.db_name = 'HealthScreeningDB';
        this.version = 1;
        this.initDB();
    }

    initDB() {
        if (!window.indexedDB) {
            console.warn('IndexedDB not supported, using localStorage fallback');
            return;
        }

        const request = indexedDB.open(this.db_name, this.version);

        request.onerror = (event) => {
            console.error('Database error:', event.target.error);
        };

        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains('screenings')) {
                const store = db.createObjectStore('screenings', { keyPath: 'id', autoIncrement: true });
                store.createIndex('timestamp', 'timestamp', { unique: false });
            }
        };
    }

    async saveScreening(session) {
        return new Promise((resolve, reject) => {
            if (!window.indexedDB) {
                // Fallback to localStorage
                const history = JSON.parse(localStorage.getItem('screeningHistory') || '[]');
                history.push({
                    id: Date.now(),
                    ...session
                });
                localStorage.setItem('screeningHistory', JSON.stringify(history));
                resolve();
                return;
            }

            const request = indexedDB.open(this.db_name);
            request.onsuccess = (event) => {
                const db = event.target.result;
                const transaction = db.transaction(['screenings'], 'readwrite');
                const store = transaction.objectStore('screenings');
                
                const addRequest = store.add({
                    timestamp: new Date().toISOString(),
                    ...session
                });

                addRequest.onsuccess = () => resolve();
                addRequest.onerror = () => reject(addRequest.error);
            };
        });
    }

    async getScreenings() {
        return new Promise((resolve) => {
            if (!window.indexedDB) {
                const history = JSON.parse(localStorage.getItem('screeningHistory') || '[]');
                resolve(history);
                return;
            }

            const request = indexedDB.open(this.db_name);
            request.onsuccess = (event) => {
                const db = event.target.result;
                const transaction = db.transaction(['screenings'], 'readonly');
                const store = transaction.objectStore('screenings');
                const getAllRequest = store.getAll();

                getAllRequest.onsuccess = () => resolve(getAllRequest.result);
                getAllRequest.onerror = () => resolve([]);
            };
        });
    }
}

// Main Health Assistant Class
class OfflineHealthAssistant {
    constructor() {
        this.knowledge_base = new HealthKnowledgeBase();
        this.triage_engine = new TriageEngine(this.knowledge_base);
        this.symptom_analyzer = new SymptomAnalyzer(this.knowledge_base);
        this.storage_manager = new LocalStorageManager();
        this.screening_history = [];
        this.loadHistory();
    }

    processHealthForm(form_data) {
        const symptoms_text = form_data.symptoms || '';
        const patient_info = {
            age: form_data.age || 0,
            pregnant: form_data.pregnant || false,
            chronic_conditions: form_data.chronic_conditions || []
        };

        const symptom_analysis = this.symptom_analyzer.analyze_symptoms(symptoms_text, patient_info);
        const triage_result = this.triage_engine.assess_urgency(symptom_analysis.identified_symptoms, patient_info);

        const response = {
            triage_assessment: triage_result,
            symptom_analysis: symptom_analysis,
            disclaimer: this.getDisclaimer(),
            timestamp: new Date().toISOString()
        };

        this.saveScreeningSession(form_data, response);
        return response;
    }

    async saveScreeningSession(form_data, response) {
        await this.storage_manager.saveScreening({
            form_data: form_data,
            response: response
        });
        this.screening_history.push({ form_data, response });
    }

    async loadHistory() {
        this.screening_history = await this.storage_manager.getScreenings();
    }

    getScreeningHistory() {
        return this.screening_history;
    }

    getDisclaimer() {
        return `IMPORTANT: This is not a medical diagnosis. This system provides health screening and educational information only. Always consult with a healthcare professional for medical advice. In case of emergency, seek immediate medical attention.`;
    }

    // Method to add custom knowledge for specific clinics
    addCustomCondition(condition_name, symptoms, advice, when_to_seek_help) {
        this.knowledge_base.conditions_db[condition_name] = {
            symptoms: symptoms,
            severity: 2, // Default medium severity
            self_care_advice: advice,
            when_to_seek_help: when_to_seek_help
        };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { OfflineHealthAssistant };
}