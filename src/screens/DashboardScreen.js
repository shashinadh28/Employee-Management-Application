import React, { useState, useRef, useCallback } from 'react';
import {
    View, Text, StyleSheet, FlatList, TouchableOpacity,
    Animated, Alert, StatusBar, SafeAreaView, Platform, TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import EmployeeCard from '../components/EmployeeCard';
import { sampleEmployees } from '../data/employees';
import { colors, spacing, radius, shadows } from '../styles/theme';

const DashboardScreen = ({ navigation }) => {
    const [employees, setEmployees] = useState(sampleEmployees);
    const [search, setSearch] = useState('');
    const fabScale = useRef(new Animated.Value(0)).current;

    useFocusEffect(
        useCallback(() => {
            Animated.spring(fabScale, {
                toValue: 1, useNativeDriver: true,
                tension: 200, friction: 7, delay: 100,
            }).start();

            // Pick up new employee from AddEmployee screen
            const state = navigation.getState();
            const thisRoute = state?.routes?.find(r => r.name === 'Dashboard');
            if (thisRoute?.params?.newEmployee) {
                setEmployees(prev => [thisRoute.params.newEmployee, ...prev]);
                navigation.setParams({ newEmployee: null });
            }
            return () => fabScale.setValue(0);
        }, [navigation])
    );

    const handleDelete = (id) => {
        Alert.alert('Remove Employee', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Remove', style: 'destructive',
                onPress: () => setEmployees(prev => prev.filter(e => e.id !== id)),
            },
        ]);
    };

    const filtered = employees.filter(e =>
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.role.toLowerCase().includes(search.toLowerCase()) ||
        e.department.toLowerCase().includes(search.toLowerCase())
    );

    const departments = new Set(employees.map(e => e.department)).size;

    const ListHeader = () => (
        <View>
            {/* Stats row */}
            <View style={styles.statsRow}>
                <View style={styles.statCard}>
                    <Text style={styles.statNum}>{employees.length}</Text>
                    <Text style={styles.statLbl}>Total</Text>
                </View>
                <View style={[styles.statCard, styles.statBorder]}>
                    <Text style={styles.statNum}>{employees.length}</Text>
                    <Text style={styles.statLbl}>Active</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statNum}>{departments}</Text>
                    <Text style={styles.statLbl}>Depts</Text>
                </View>
            </View>

            {/* Search */}
            <View style={styles.searchWrap}>
                <Ionicons name="search-outline" size={16} color={colors.text.muted} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search by name, role or department…"
                    placeholderTextColor={colors.text.muted}
                    value={search}
                    onChangeText={setSearch}
                />
                {search.length > 0 && (
                    <TouchableOpacity onPress={() => setSearch('')}>
                        <Ionicons name="close-circle" size={16} color={colors.text.muted} />
                    </TouchableOpacity>
                )}
            </View>

            <Text style={styles.sectionLabel}>{filtered.length} Employee{filtered.length !== 1 ? 's' : ''}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle="light-content" backgroundColor={colors.header} />

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerSmall}>Good Day 👋</Text>
                    <Text style={styles.headerTitle}>Employee Directory</Text>
                </View>
                <TouchableOpacity
                    style={styles.logoutBtn}
                    onPress={() => Alert.alert('Logout', 'Sign out?', [
                        { text: 'Cancel', style: 'cancel' },
                        { text: 'Logout', style: 'destructive', onPress: () => navigation.replace('Login') },
                    ])}
                >
                    <Ionicons name="log-out-outline" size={20} color="#fff" />
                </TouchableOpacity>
            </View>

            <FlatList
                data={filtered}
                keyExtractor={item => item.id}
                renderItem={({ item }) => <EmployeeCard employee={item} onDelete={handleDelete} />}
                ListHeaderComponent={<ListHeader />}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={() => (
                    <View style={styles.empty}>
                        <Ionicons name="people-outline" size={56} color={colors.border} />
                        <Text style={styles.emptyTitle}>No Employees Found</Text>
                        <Text style={styles.emptySub}>Tap + to add a new employee</Text>
                    </View>
                )}
            />

            {/* FAB */}
            <Animated.View style={[styles.fabWrap, { transform: [{ scale: fabScale }] }]}>
                <TouchableOpacity
                    style={styles.fab}
                    onPress={() => navigation.navigate('AddEmployee')}
                    activeOpacity={0.85}
                >
                    <Ionicons name="add" size={28} color="#fff" />
                </TouchableOpacity>
            </Animated.View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.background },

    header: {
        backgroundColor: colors.header,
        paddingHorizontal: spacing.md,
        paddingTop: Platform.OS === 'android' ? 14 : 10,
        paddingBottom: 20,
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    },
    headerSmall: { fontSize: 12, color: 'rgba(255,255,255,0.7)' },
    headerTitle: { fontSize: 20, fontWeight: '700', color: '#fff' },
    logoutBtn: {
        width: 36, height: 36, borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center', justifyContent: 'center',
    },

    list: { paddingBottom: 100 },

    statsRow: {
        flexDirection: 'row',
        backgroundColor: colors.surface,
        marginHorizontal: spacing.md,
        marginTop: -16,
        borderRadius: radius.lg,
        marginBottom: spacing.md,
        ...shadows.card,
    },
    statCard: { flex: 1, alignItems: 'center', paddingVertical: 16 },
    statBorder: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: colors.border },
    statNum: { fontSize: 20, fontWeight: '700', color: colors.primary },
    statLbl: { fontSize: 11, color: colors.text.muted, marginTop: 2, textTransform: 'uppercase' },

    searchWrap: {
        flexDirection: 'row', alignItems: 'center', gap: 8,
        backgroundColor: colors.surface,
        marginHorizontal: spacing.md,
        borderRadius: radius.md,
        paddingHorizontal: spacing.md,
        height: 42,
        borderWidth: 1, borderColor: colors.border,
        marginBottom: spacing.sm,
    },
    searchInput: { flex: 1, fontSize: 13, color: colors.text.primary },

    sectionLabel: {
        fontSize: 11, fontWeight: '600', color: colors.text.muted,
        paddingHorizontal: spacing.md + 4,
        marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.8,
    },

    empty: { alignItems: 'center', paddingTop: 60 },
    emptyTitle: { fontSize: 16, fontWeight: '600', color: colors.text.secondary, marginTop: 12 },
    emptySub: { fontSize: 13, color: colors.text.muted, marginTop: 4 },

    fabWrap: { position: 'absolute', bottom: 28, right: 22, ...shadows.card },
    fab: {
        width: 56, height: 56, borderRadius: 28,
        backgroundColor: colors.primary,
        alignItems: 'center', justifyContent: 'center',
        shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35, shadowRadius: 8, elevation: 8,
    },
});

export default DashboardScreen;
