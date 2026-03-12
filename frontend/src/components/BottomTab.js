import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const tabs = [
    { id: 'medecins', label: 'Médecins', icon: '👨‍⚕️' },
    { id: 'statistics', label: 'Stats', icon: '📈' },
];

const BottomTab = ({ currentRoute, setCurrentRoute }) => {
    return (
        <View style={styles.container}>
            {tabs.map(tab => {
                const isActive = currentRoute === tab.id;
                return (
                    <TouchableOpacity
                        key={tab.id}
                        style={styles.tab}
                        onPress={() => setCurrentRoute(tab.id)}
                        activeOpacity={0.7}
                    >
                        {isActive && <View style={styles.activeIndicator} />}
                        <View style={[styles.iconContainer, isActive && styles.iconContainerActive]}>
                            <Text style={styles.icon}>{tab.icon}</Text>
                        </View>
                        <Text style={[styles.label, isActive && styles.labelActive]}>
                            {tab.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        height: 65,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
        elevation: 10,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: -2 },
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 6,
    },
    activeIndicator: {
        position: 'absolute',
        top: 0,
        width: 50,
        height: 3,
        backgroundColor: '#1E88E5',
        borderRadius: 2,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconContainerActive: {
        backgroundColor: '#e3f2fd',
    },
    icon: {
        fontSize: 20,
    },
    label: {
        fontSize: 11,
        color: '#9e9e9e',
        fontWeight: '600',
        marginTop: 2,
    },
    labelActive: {
        color: '#1E88E5',
        fontWeight: '700',
    },
});

export default BottomTab;
