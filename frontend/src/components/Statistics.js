import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get("window").width > 800 ? 800 : Dimensions.get("window").width;

const chartConfig = {
    backgroundGradientFrom: "#ffffff",
    backgroundGradientTo: "#ffffff",
    color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.5,
    useShadowColorFromDataset: false
};

const Statistics = ({ medecins }) => {
    if (!medecins || medecins.length === 0) return null;

    const prestations = medecins.map(m => m.nombre_de_jours * m.taux_journalier);
    const minPrestation = Math.min(...prestations);
    const maxPrestation = Math.max(...prestations);
    const totalPrestation = prestations.reduce((sum, current) => sum + current, 0);



    // Pie Chart Data
    const colors = ["#f44336", "#2196F3", "#4CAF50"];
    const pieData = [
        {
            name: "Minimal",
            prestation: minPrestation,
            color: colors[0],
            legendFontColor: "#333",
            legendFontSize: 12
        },
        {
            name: "Maximal",
            prestation: maxPrestation,
            color: colors[1],
            legendFontColor: "#333",
            legendFontSize: 12
        },
        {
            name: "Total",
            prestation: totalPrestation,
            color: colors[2],
            legendFontColor: "#333",
            legendFontSize: 12
        }
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Statistiques des Prestations</Text>

            <View style={styles.statsSummary}>
                <Text style={styles.statText}>Total: <Text style={styles.bold}>{totalPrestation.toLocaleString('fr-FR')} Ar</Text></Text>
                <Text style={styles.statText}>Min: <Text style={styles.bold}>{minPrestation.toLocaleString('fr-FR')} Ar</Text></Text>
                <Text style={styles.statText}>Max: <Text style={styles.bold}>{maxPrestation.toLocaleString('fr-FR')} Ar</Text></Text>
            </View>



            <Text style={styles.chartTitle}>Répartition par Médecin (Camembert)</Text>
            <View style={{ alignItems: 'center' }}>
                <PieChart
                    data={pieData}
                    width={screenWidth - 40}
                    height={220}
                    chartConfig={chartConfig}
                    accessor={"prestation"}
                    backgroundColor={"transparent"}
                    paddingLeft={"15"}
                    absolute
                    style={styles.chart}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 8,
        marginVertical: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    header: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
    statsSummary: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
        padding: 15,
        backgroundColor: '#f5f5f5',
        borderRadius: 8
    },
    statText: { fontSize: 16 },
    bold: { fontWeight: 'bold', color: '#000' },
    chartTitle: { fontSize: 16, fontWeight: '600', marginVertical: 10, textAlign: 'center' },
    chart: { marginVertical: 8, borderRadius: 8 }
});

export default Statistics;
