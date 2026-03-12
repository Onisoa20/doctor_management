import React from 'react';
import { View, Text, StyleSheet, Platform, TouchableOpacity } from 'react-native';

const NavBar = ({ onMenuPress }) => {
    return (
        <View style={styles.navBar}>
            <View style={styles.leftSection}>
                {Platform.OS !== 'web' && (
                    <TouchableOpacity onPress={onMenuPress} style={styles.menuIconBtn}>
                        <Text style={styles.menuIcon}>☰</Text>
                    </TouchableOpacity>
                )}
                <Text style={styles.title}>🏥 DocManage Pro</Text>
            </View>

            <View style={styles.profile}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>A</Text>
                </View>
                <Text style={styles.profileName}>Admin</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    navBar: {
        height: 60,
        backgroundColor: '#1E88E5',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
        zIndex: 10,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIconBtn: {
        marginRight: 15,
    },
    menuIcon: {
        fontSize: 24,
        color: '#fff',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        letterSpacing: 0.5,
    },
    profile: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    avatarText: {
        color: '#1E88E5',
        fontWeight: 'bold',
        fontSize: 18,
    },
    profileName: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    }
});

export default NavBar;
