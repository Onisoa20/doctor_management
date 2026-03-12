import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';

const Sidebar = ({ currentRoute, onNavigate }) => {
    const menuItems = [
        { id: 'medecins', label: 'Liste Médecins', icon: '👨‍⚕️' },
        { id: 'statistics', label: 'Statistiques', icon: '📈' },
    ];

    return (
        <View style={styles.sidebar}>
            <View style={styles.menuContainer}>
                {menuItems.map(item => (
                    <TouchableOpacity
                        key={item.id}
                        style={[styles.menuItem, currentRoute === item.id && styles.activeMenuItem]}
                        onPress={() => onNavigate(item.id)}
                    >
                        <Text style={styles.menuIcon}>{item.icon}</Text>
                        <Text style={[styles.menuLabel, currentRoute === item.id && styles.activeMenuLabel]}>{item.label}</Text>
                    </TouchableOpacity>
                ))}
            </View>
            <View style={styles.footer}>
                <Text style={styles.footerText}>© 2026 DocManage</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    sidebar: {
        width: Platform.OS === 'web' ? 250 : 200,
        backgroundColor: '#2c3e50',
        borderRightWidth: 1,
        borderRightColor: '#eee',
        justifyContent: 'space-between',
        paddingTop: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 3,
        shadowOffset: { width: 2, height: 0 },
    },
    menuContainer: {
        flex: 1,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 20,
        marginBottom: 5,
        borderLeftWidth: 4,
        borderLeftColor: 'transparent',
    },
    activeMenuItem: {
        backgroundColor: '#34495e',
        borderLeftColor: '#1E88E5',
    },
    menuIcon: {
        fontSize: 20,
        marginRight: 15,
    },
    menuLabel: {
        fontSize: 16,
        color: '#bdc3c7',
        fontWeight: '500',
    },
    activeMenuLabel: {
        color: '#fff',
        fontWeight: 'bold',
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#34495e',
        alignItems: 'center',
    },
    footerText: {
        color: '#7f8c8d',
        fontSize: 12,
    }
});

export default Sidebar;
