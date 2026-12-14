import SwiftUI
import Foundation

// Local classroom simulation. Use invented values only.
struct ContentView: View {
    var body: some View { RegistrationView() }
}

struct LabeledField: View {
    let label: String
    @Binding var text: String
    var body: some View {
        TextField(label, text: $text, prompt: Text("Required"))
            .textInputAutocapitalization(.never)
            .autocorrectionDisabled()
    }
}

struct RegistrationView: View {
    enum RegField: Hashable { case username, email, password }
    @FocusState private var focusedField: RegField?
    @State private var username = ""
    @State private var email = ""
    @State private var password = ""
    @State private var savedUsername = ""
    @State private var savedEmail = ""
    @State private var draftUsername = ""
    @State private var draftEmail = ""
    @State private var editing = false
    @State private var attempted = false

    private func clean(_ value: String) -> String {
        value.trimmingCharacters(in: .whitespacesAndNewlines)
    }

    // Deliberately simple predicates for boundary tests.
    private func passesEmailRule(_ value: String) -> Bool {
        value.contains("@") && value.contains(".")
    }
    private var cleanUsername: String { clean(username) }
    private var isEmailValid: Bool { passesEmailRule(email) }
    private var canRegister: Bool {
        !cleanUsername.isEmpty && isEmailValid && password.count >= 8
    }
    private var isProfileValid: Bool {
        !clean(draftUsername).isEmpty && passesEmailRule(draftEmail)
    }

    var body: some View {
        Form {
            Text("Practice only. Use made-up details and a dummy password.")
            if savedUsername.isEmpty {
                Section("Registration") {
                    LabeledField(label: "Username", text: $username)
                        .focused($focusedField, equals: .username)
                        .submitLabel(.next)
                        .onSubmit { focusedField = .email }
                    TextField("Email", text: $email, prompt: Text("name@example.org"))
                        .keyboardType(.emailAddress)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .focused($focusedField, equals: .email)
                        .submitLabel(.next)
                        .onSubmit { focusedField = .password }
                    SecureField("Password", text: $password, prompt: Text("8+ characters"))
                        .focused($focusedField, equals: .password)
                        .submitLabel(.done)
                        .onSubmit { submitRegistration() }
                    Text("Enter a name, an email with @ and a dot, and at least eight password characters.")
                    if attempted {
                        if cleanUsername.isEmpty { Text("Enter a username containing more than spaces.") }
                        if !isEmailValid { Text("Include @ and a dot, as in name@example.org.") }
                        if password.count < 8 { Text("Use at least eight characters.") }
                    }
                    Button("Register", action: submitRegistration).disabled(!canRegister)
                }
            } else {
                Section("Saved profile") {
                    Text(savedUsername)
                    Text(savedEmail)
                    if !editing {
                        Button("Edit Profile") {
                            draftUsername = savedUsername
                            draftEmail = savedEmail
                            editing = true
                        }
                    }
                }
                if editing {
                    Section("Draft") {
                        LabeledField(label: "Username", text: $draftUsername)
                        LabeledField(label: "Email", text: $draftEmail)
                            .keyboardType(.emailAddress)
                            .onSubmit { saveProfile() }
                        if !isProfileValid { Text("Enter a name and an email with @ and a dot.") }
                        Button("Save", action: saveProfile).disabled(!isProfileValid)
                        Button("Cancel", role: .cancel) { editing = false }
                    }
                }
            }
        }
    }

    private func submitRegistration() {
        attempted = true
        guard canRegister else {
            focusedField = cleanUsername.isEmpty ? .username : (!isEmailValid ? .email : .password)
            return
        }
        focusedField = nil
        savedUsername = cleanUsername
        savedEmail = clean(email)
        password = ""
    }

    private func saveProfile() {
        guard isProfileValid else { return }
        savedUsername = clean(draftUsername)
        savedEmail = clean(draftEmail)
        editing = false
    }
}
