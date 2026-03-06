import React, { useState, useRef } from 'react';
import {
    View, Text, StyleSheet, TextInput, TouchableOpacity,
    ScrollView, KeyboardAvoidingView, Platform, Alert,
    StatusBar, SafeAreaView, Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '../styles/theme';

const DEPARTMENTS = [
    'Engineering', 'Product', 'Design', 'Infrastructure',
    'Analytics', 'Human Resources', 'Marketing', 'Finance',
];

const AddEmployeeScreen = ({ navigation }) => {
    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [email, setEmail] = useState('');
    const [dept, setDept] = useState('Engineering');
    const [focused, setFocused] = useState(null);
    const btnScale = useRef(new Animated.Value(1)).current;

    const handleSave = () => {
        if (!name.trim() || !role.trim() || !email.trim()) {
            Alert.alert('Missing Fields', 'Please fill in all fields.');
            return;
        }
        if (!email.includes('@')) {
            Alert.alert('Invalid Email', 'Please enter a valid email address.');
            return;
        }
        Animated.sequence([
            Animated.timing(btnScale, { toValue: 0.94, duration: 80, useNativeDriver: true }),
            Animated.timing(btnScale, { toValue: 1, duration: 80, useNativeDriver: true }),
        ]).start(() => {
            const seed = (name.charCodeAt(0) * 7 + name.length * 13) % 50 + 1;
            const newEmployee = {
                id: Date.now().toString(),
                name: name.trim(),
                role: role.trim(),
                email: email.trim().toLowerCase(),
                department: dept,
                avatar: `https://i.pravatar.cc/150?img=${seed}`,
                joinDate: new Date().toISOString().split('T')[0],
                status: 'active',
            };
            navigation.navigate('Dashboard', { newEmployee });
        });
    };

    const Field = ({ label, value, onChange, placeholder, icon, type, fieldKey }) => (
        <View style={styles.fieldGroup}>
            <Text style={styles.label}>{label}</Text>
            <View style={[styles.inputRow, focused === fieldKey && styles.inputFocused]}>
                <Ionicons name={icon} size={17} color={focused === fieldKey ? colors.primary : colors.text.muted} />
                <TextInput
                    style={styles.input}
                    value={value}
                    onChangeText={onChange}
                    placeholder={placeholder}
                    placeholderTextColor={colors.text.muted}
                    keyboardType={type || 'default'}
                    autoCapitalize={type === 'email-address' ? 'none' : 'words'}
                    onFocus={() => setFocused(fieldKey)}
                    onBlur={() => setFocused(null)}
                />
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="light-content" backgroundColor={colors.header} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={20} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Add Employee</Text>
                <View style={{ width: 36 }} />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
                    <View style={styles.card}>
                        {/* Avatar placeholder */}
                        <View style={styles.avatarRow}>
                            <View style={styles.avatarCircle}>
                                <Ionicons name="person" size={30} color="#fff" />
                            </View>
                            <View>
                                <Text style={styles.avatarLabel}>Profile Avatar</Text>
                                <Text style={styles.avatarSub}>Auto-generated from name</Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <Field label="Full Name *" value={name} onChange={setName}
                            placeholder="e.g. John Smith" icon="person-outline" fieldKey="name" />
                        <Field label="Job Role *" value={role} onChange={setRole}
                            placeholder="e.g. Senior Developer" icon="briefcase-outline" fieldKey="role" />
                        <Field label="Email Address *" value={email} onChange={setEmail}
                            placeholder="john@company.com" icon="mail-outline" type="email-address" fieldKey="email" />

                        {/* Department */}
                        <Text style={styles.label}>Department</Text>
                        <View style={styles.chips}>
                            {DEPARTMENTS.map(d => (
                                <TouchableOpacity
                                    key={d}
                                    style={[styles.chip, dept === d && styles.chipSelected]}
                                    onPress={() => setDept(d)}
                                >
                                    <Text style={[styles.chipText, dept === d && styles.chipTextSelected]}>{d}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Save */}
                    <Animated.View style={{ transform: [{ scale: btnScale }] }}>
                        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} activeOpacity={0.85}>
                            <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
                            <Text style={styles.saveBtnText}>Save Employee</Text>
                        </TouchableOpacity>
                    </Animated.View>

                    <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
                        <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },

    header: {
        backgroundColor: colors.header,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: spacing.md,
        paddingTop: Platform.OS === 'android' ? 14 : 10,
        paddingBottom: 16,
    },
    backBtn: {
        width: 36, height: 36, borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center', justifyContent: 'center',
    },
    headerTitle: { fontSize: 17, fontWeight: '700', color: '#fff' },

    scroll: { padding: spacing.md, paddingBottom: 40 },

    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.xl,
        padding: spacing.lg,
        marginBottom: spacing.md,
        ...shadows.card,
    },

    avatarRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 16 },
    avatarCircle: {
        width: 60, height: 60, borderRadius: 30,
        backgroundColor: colors.primary,
        alignItems: 'center', justifyContent: 'center',
    },
    avatarLabel: { fontSize: 14, fontWeight: '600', color: colors.text.primary },
    avatarSub: { fontSize: 12, color: colors.text.muted, marginTop: 2 },

    divider: { height: 1, backgroundColor: colors.border, marginBottom: 16 },

    fieldGroup: { marginBottom: spacing.md },
    label: { fontSize: 13, fontWeight: '600', color: colors.text.primary, marginBottom: 6 },
    inputRow: {
        flexDirection: 'row', alignItems: 'center', gap: 8,
        backgroundColor: colors.background,
        borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border,
        paddingHorizontal: spacing.md, height: 48,
    },
    inputFocused: { borderColor: colors.primary, backgroundColor: '#EFF6FF' },
    input: { flex: 1, fontSize: 14, color: colors.text.primary },

    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 4 },
    chip: {
        paddingHorizontal: 12, paddingVertical: 6,
        borderRadius: radius.full,
        borderWidth: 1.5, borderColor: colors.border,
        backgroundColor: colors.background,
    },
    chipSelected: { borderColor: colors.primary, backgroundColor: colors.primaryLight },
    chipText: { fontSize: 12, color: colors.text.secondary, fontWeight: '500' },
    chipTextSelected: { color: colors.primary, fontWeight: '600' },

    saveBtn: {
        backgroundColor: colors.primary, borderRadius: radius.md,
        height: 52, flexDirection: 'row', alignItems: 'center',
        justifyContent: 'center', gap: 8, marginBottom: spacing.sm,
        shadowColor: colors.primary, shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3, shadowRadius: 6, elevation: 5,
    },
    saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },

    cancelBtn: { alignItems: 'center', paddingVertical: spacing.md },
    cancelText: { fontSize: 14, color: colors.text.secondary },
});

export default AddEmployeeScreen;
