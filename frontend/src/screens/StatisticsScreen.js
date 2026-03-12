import React from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import Statistics from '../components/Statistics';
import { useMedecins } from '../context/MedecinContext';

const StatisticsScreen = () => {
    const { medecins } = useMedecins();

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.header}>
                <Text style={styles.title}>Statistiques</Text>
                <Text style={styles.subtitle}>Analyse des prestations des médecins</Text>
            </View>
            <Statistics medecins={medecins} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f4f7f6' },
    content: { padding: 20 },
    header: { marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#dcdde1', paddingBottom: 15 },
    title: { fontSize: 24, fontWeight: '800', color: '#2c3e50' },
    subtitle: { fontSize: 14, color: '#7f8c8d' },
});

export default StatisticsScreen;
