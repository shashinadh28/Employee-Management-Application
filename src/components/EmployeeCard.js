import React, { useRef } from 'react';
import {
    View, Text, StyleSheet, Image, TouchableOpacity, Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '../styles/theme';

const departmentColor = (dept) => {
    const map = colors.badge;
    return map[dept] || { bg: '#F3F4F6', text: '#374151' };
};

const getInitials = (name) =>
    name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

const EmployeeCard = ({ employee, onDelete }) => {
    const scale = useRef(new Animated.Value(1)).current;

    const onPressIn = () =>
        Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 50 }).start();
    const onPressOut = () =>
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 50 }).start();

    const badge = departmentColor(employee.department);

    return (
        <Animated.View style={[styles.wrapper, shadows.card, { transform: [{ scale }] }]}>
            <TouchableOpacity
                activeOpacity={1}
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                style={styles.card}
            >
                {/* Left border accent */}
                <View style={[styles.accent, { backgroundColor: badge.text }]} />

                {/* Avatar */}
                <View style={styles.avatarWrap}>
                    {employee.avatar ? (
                        <Image source={{ uri: employee.avatar }} style={styles.avatar} />
                    ) : (
                        <View style={[styles.avatarFallback, { backgroundColor: badge.text }]}>
                            <Text style={styles.initials}>{getInitials(employee.name)}</Text>
                        </View>
                    )}
                    <View style={styles.onlineDot} />
                </View>

                {/* Info */}
                <View style={styles.info}>
                    <Text style={styles.name} numberOfLines={1}>{employee.name}</Text>
                    <Text style={styles.role} numberOfLines={1}>{employee.role}</Text>
                    <View style={[styles.badge, { backgroundColor: badge.bg }]}>
                        <Text style={[styles.badgeText, { color: badge.text }]}>{employee.department}</Text>
                    </View>
                </View>

                {/* Delete */}
                <TouchableOpacity
                    style={styles.deleteBtn}
                    onPress={() => onDelete && onDelete(employee.id)}
                    hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                >
                    <Ionicons name="trash-outline" size={17} color={colors.danger} />
                </TouchableOpacity>
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        marginHorizontal: spacing.md,
        marginVertical: 5,
        borderRadius: radius.lg,
        backgroundColor: colors.surface,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: radius.lg,
        overflow: 'hidden',
        paddingVertical: 14,
        paddingRight: spacing.md,
        backgroundColor: colors.surface,
    },
    accent: { width: 4, alignSelf: 'stretch', borderRadius: 2, marginRight: 14 },

    avatarWrap: { position: 'relative', marginRight: 12 },
    avatar: { width: 50, height: 50, borderRadius: 25, borderWidth: 1.5, borderColor: colors.border },
    avatarFallback: {
        width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center',
    },
    initials: { color: '#fff', fontSize: 16, fontWeight: '700' },
    onlineDot: {
        position: 'absolute', bottom: 1, right: 1,
        width: 11, height: 11, borderRadius: 6,
        backgroundColor: colors.secondary, borderWidth: 2, borderColor: '#fff',
    },

    info: { flex: 1 },
    name: { fontSize: 14, fontWeight: '600', color: colors.text.primary, marginBottom: 2 },
    role: { fontSize: 12, color: colors.text.secondary, marginBottom: 5 },
    badge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 8, paddingVertical: 2,
        borderRadius: radius.full,
    },
    badgeText: { fontSize: 10, fontWeight: '600' },

    deleteBtn: {
        width: 34, height: 34, borderRadius: 17,
        backgroundColor: colors.dangerLight,
        alignItems: 'center', justifyContent: 'center',
    },
});

export default EmployeeCard;
