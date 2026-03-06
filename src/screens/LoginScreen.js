import React, { useState, useRef, useEffect } from 'react';
import {
    View, Text, StyleSheet, TextInput, TouchableOpacity,
    KeyboardAvoidingView, Platform, Animated, StatusBar, SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../styles/theme';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [emailFocused, setEmailFocused] = useState(false);
    const [passFocused, setPassFocused] = useState(false);
    const [loading, setLoading] = useState(false);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(40)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
            Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
        ]).start();
    }, []);

    const handleLogin = () => {
        if (!email.trim() || !password.trim()) return;
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            navigation.replace('Dashboard');
        }, 1000);
    };

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="light-content" backgroundColor={colors.header} />
            {/* Top header block */}
            <View style={styles.topBar}>
                <View style={styles.logoBox}>
                    <Ionicons name="people" size={28} color={colors.text.white} />
                </View>
                <Text style={styles.appName}>Employee Manager</Text>
                <Text style={styles.appTagline}>Your workforce, organized.</Text>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.flex}
            >
                <Animated.View
                    style={[styles.card, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
                >
                    <Text style={styles.cardTitle}>Sign In</Text>
                    <Text style={styles.cardSub}>Enter your credentials to continue</Text>

                    {/* Email */}
                    <Text style={styles.label}>Email Address</Text>
                    <View style={[styles.inputRow, emailFocused && styles.inputFocused]}>
                        <Ionicons name="mail-outline" size={18} color={emailFocused ? colors.primary : colors.text.muted} />
                        <TextInput
                            style={styles.input}
                            value={email}
                            onChangeText={setEmail}
                            placeholder="you@company.com"
                            placeholderTextColor={colors.text.muted}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            onFocus={() => setEmailFocused(true)}
                            onBlur={() => setEmailFocused(false)}
                        />
                    </View>

                    {/* Password */}
                    <Text style={styles.label}>Password</Text>
                    <View style={[styles.inputRow, passFocused && styles.inputFocused]}>
                        <Ionicons name="lock-closed-outline" size={18} color={passFocused ? colors.primary : colors.text.muted} />
                        <TextInput
                            style={styles.input}
                            value={password}
                            onChangeText={setPassword}
                            placeholder="Enter password"
                            placeholderTextColor={colors.text.muted}
                            secureTextEntry={!showPassword}
                            onFocus={() => setPassFocused(true)}
                            onBlur={() => setPassFocused(false)}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                            <Ionicons name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.text.muted} />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.hint}>Any email & password will work (demo)</Text>

                    <TouchableOpacity
                        style={[styles.loginBtn, (!email || !password) && styles.loginBtnDisabled]}
                        onPress={handleLogin}
                        disabled={!email || !password}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.loginBtnText}>
                            {loading ? 'Signing in...' : 'Sign In'}
                        </Text>
                        {!loading && <Ionicons name="arrow-forward" size={18} color="#fff" style={{ marginLeft: 6 }} />}
                    </TouchableOpacity>
                </Animated.View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },
    flex: { flex: 1, justifyContent: 'center' },

    topBar: {
        backgroundColor: colors.header,
        paddingTop: Platform.OS === 'android' ? 40 : 20,
        paddingBottom: 32,
        alignItems: 'center',
    },
    logoBox: {
        width: 60, height: 60, borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center', justifyContent: 'center', marginBottom: 10,
    },
    appName: { fontSize: 22, fontWeight: '700', color: '#fff', letterSpacing: -0.3 },
    appTagline: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 4 },

    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.xl,
        margin: spacing.md,
        padding: spacing.lg,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 4,
    },
    cardTitle: { fontSize: 20, fontWeight: '700', color: colors.text.primary },
    cardSub: { fontSize: 13, color: colors.text.secondary, marginBottom: spacing.lg, marginTop: 4 },

    label: { fontSize: 13, fontWeight: '600', color: colors.text.primary, marginBottom: 6 },
    inputRow: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: colors.background,
        borderRadius: radius.md, borderWidth: 1.5,
        borderColor: colors.border,
        paddingHorizontal: spacing.md, height: 48,
        marginBottom: spacing.md, gap: 8,
    },
    inputFocused: { borderColor: colors.primary, backgroundColor: '#EFF6FF' },
    input: { flex: 1, fontSize: 14, color: colors.text.primary },

    hint: { fontSize: 11, color: colors.text.muted, textAlign: 'center', marginBottom: spacing.md },

    loginBtn: {
        backgroundColor: colors.primary, borderRadius: radius.md,
        height: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    },
    loginBtnDisabled: { opacity: 0.45 },
    loginBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});

export default LoginScreen;
