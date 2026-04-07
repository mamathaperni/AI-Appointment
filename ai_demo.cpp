#include <iostream>
#include <string>
#include <vector>
#include <map>

using namespace std;

// Hospital Management System - C++ Demo Version
// This demonstrates the AI logic concept

class Doctor {
public:
    string name;
    string specialization;
    string qualification;
    string contact;

    Doctor(string n, string s, string q, string c)
        : name(n), specialization(s), qualification(q), contact(c) {}
};

class HospitalManagementSystem {
private:
    map<string, Doctor> doctors;

public:
    HospitalManagementSystem() {
        // Initialize doctors database
        doctors["cardiac"] = Doctor("Dr. Jeel Patel", "CCU & ICU", "MBBS", "unityhospital@gmail.com");
        doctors["surgery"] = Doctor("Dr. Dhruv Shah", "General Surgery", "MBBS, MS, DNB", "unityhospital@gmail.com");
        doctors["neurology"] = Doctor("Dr. Sahil Achhava", "Neurology", "MBBS", "unityhospital@gmail.com");
        doctors["dermatology"] = Doctor("Dr. Yagnesh Patel", "Dermatology", "MD", "unityhospital@gmail.com");
        doctors["eye"] = Doctor("Dr. Namita Bhoj", "Eye Specialist", "MBBS, MS, MD", "unityhospital@gmail.com");
        doctors["pediatric"] = Doctor("Dr. Harshil Patel", "Child Care", "Consultant", "unityhospital@gmail.com");
        doctors["general"] = Doctor("Dr. Vijeta Kumari", "Health Checkup", "MBBS", "unityhospital@gmail.com");
    }

    string analyzeSymptoms(string symptoms) {
        // Convert to lowercase for case-insensitive matching
        transform(symptoms.begin(), symptoms.end(), symptoms.begin(), ::tolower);

        // Emergency detection
        if (symptoms.find("heart") != string::npos ||
            symptoms.find("accident") != string::npos ||
            symptoms.find("breathing") != string::npos ||
            symptoms.find("emergency") != string::npos ||
            symptoms.find("critical") != string::npos) {
            return "emergency";
        }

        // Specialty detection
        if (symptoms.find("skin") != string::npos ||
            symptoms.find("rash") != string::npos ||
            symptoms.find("dermatology") != string::npos) {
            return "dermatology";
        }

        if (symptoms.find("eye") != string::npos ||
            symptoms.find("vision") != string::npos) {
            return "eye";
        }

        if (symptoms.find("child") != string::npos ||
            symptoms.find("baby") != string::npos ||
            symptoms.find("pediatric") != string::npos) {
            return "pediatric";
        }

        if (symptoms.find("fever") != string::npos ||
            symptoms.find("cold") != string::npos ||
            symptoms.find("flu") != string::npos) {
            return "general";
        }

        // Default to general checkup
        return "general";
    }

    void bookAppointment(string symptoms) {
        string specialty = analyzeSymptoms(symptoms);
        Doctor assignedDoctor = doctors[specialty];

        cout << "\n==========================================" << endl;
        cout << "🤖 AI HOSPITAL MANAGEMENT SYSTEM" << endl;
        cout << "==========================================" << endl;
        cout << "Patient Symptoms: " << symptoms << endl;
        cout << "AI Analysis: " << specialty << " specialty detected" << endl;
        cout << endl;

        cout << "👨‍⚕️ ASSIGNED DOCTOR:" << endl;
        cout << "Name: " << assignedDoctor.name << endl;
        cout << "Specialization: " << assignedDoctor.specialization << endl;
        cout << "Qualification: " << assignedDoctor.qualification << endl;
        cout << "Contact: " << assignedDoctor.contact << endl;
        cout << endl;

        // Appointment scheduling
        if (specialty == "emergency") {
            cout << "🚨 EMERGENCY DETECTED!" << endl;
            cout << "Appointment: Immediate (within 30 minutes)" << endl;
            cout << "Priority: HIGH - Please proceed to hospital" << endl;
        } else {
            cout << "📅 NORMAL CASE" << endl;
            cout << "Appointment: Tomorrow at 10:00 AM" << endl;
            cout << "Priority: Standard - After emergency cases" << endl;
        }

        cout << endl;
        cout << "🏥 HOSPITAL DETAILS:" << endl;
        cout << "Unity Hospital, Hyderabad, India" << endl;
        cout << "Phone: 886 666 00555" << endl;
        cout << "Email: unityhospital@gmail.com" << endl;
        cout << "==========================================" << endl;
    }
};

int main() {
    HospitalManagementSystem hms;

    cout << "Hospital Management System - AI Demo" << endl;
    cout << "====================================" << endl;
    cout << "This demonstrates the AI logic used in the web application" << endl;
    cout << endl;

    // Demo cases
    vector<string> testCases = {
        "chest pain and breathing difficulty",
        "skin rash and itching",
        "fever and headache",
        "child has high fever",
        "eye pain and blurred vision",
        "car accident with injuries"
    };

    for (string symptoms : testCases) {
        hms.bookAppointment(symptoms);
        cout << endl;
    }

    // Interactive mode
    cout << "Enter your symptoms for AI analysis (or 'quit' to exit):" << endl;
    string userSymptoms;
    while (true) {
        cout << "> ";
        getline(cin, userSymptoms);

        if (userSymptoms == "quit" || userSymptoms == "exit") {
            break;
        }

        if (!userSymptoms.empty()) {
            hms.bookAppointment(userSymptoms);
        }
    }

    cout << "Thank you for using the AI Hospital Management System!" << endl;
    return 0;
}