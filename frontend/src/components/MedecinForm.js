import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Text, ScrollView } from 'react-native';

const MedecinForm = ({ onSubmit, selected, onCancel }) => {
    const [numMed, setNumMed] = useState('');
    const [nom, setNom] = useState('');
    const [jours, setJours] = useState('');
    const [taux, setTaux] = useState('');

    useEffect(() => {
        if (selected) {
            setNumMed(selected.numMed || '');
            setNom(selected.nom || '');
            setJours(selected.nombre_de_jours ? selected.nombre_de_jours.toString() : '');
            setTaux(selected.taux_journalier ? selected.taux_journalier.toString() : '');
        } else {
            setNumMed('');
            setNom('');
            setJours('');
            setTaux('');
        }
    }, [selected]);

    const handleSubmit = () => {
        const medecin = {
            numMed,
            nom,
            nombre_de_jours: parseInt(jours, 10),
            taux_journalier: parseFloat(taux)
        };
        if (!numMed || !nom || isNaN(medecin.nombre_de_jours) || isNaN(medecin.taux_journalier)) {
            alert("Veuillez remplir tous les champs correctement.");
            return;
        }
        onSubmit(medecin);
        setNumMed('');
        setNom('');
        setJours('');
        setTaux('');
    };

    return (
        <ScrollView style={styles.formContainer}>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>N° Médecin</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: MED001"
                    placeholderTextColor="#aaa"
                    value={numMed}
                    onChangeText={setNumMed}
                />
            </View>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Nom du Médecin</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Nom complet"
                    placeholderTextColor="#aaa"
                    value={nom}
                    onChangeText={setNom}
                />
            </View>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Nombre de jours</Text>
                <TextInput
                    style={styles.input}
                    placeholder="0"
                    placeholderTextColor="#aaa"
                    keyboardType="numeric"
                    value={jours}
                    onChangeText={setJours}
                />
            </View>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Taux journalier (Ar)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="0.00"
                    placeholderTextColor="#aaa"
                    keyboardType="numeric"
                    value={taux}
                    onChangeText={setTaux}
                />
            </View>
            <View style={styles.actions}>
                <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={onCancel}>
                    <Text style={styles.cancelBtnText}>Annuler</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, styles.submitBtn]} onPress={handleSubmit}>
                    <Text style={styles.submitBtnText}>{selected ? "Enregistrer" : "Créer"}</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    formContainer: {
        width: '100%',
    },
    inputGroup: {
        marginBottom: 15,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#34495e',
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: '#dcdde1',
        padding: 12,
        borderRadius: 8,
        fontSize: 16,
        color: '#2c3e50',
        backgroundColor: '#fdfdfd'
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 15,
        gap: 15
    },
    btn: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        minWidth: 100,
        alignItems: 'center',
    },
    cancelBtn: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#e74c3c',
    },
    cancelBtnText: {
        color: '#e74c3c',
        fontWeight: 'bold'
    },
    submitBtn: {
        backgroundColor: '#1E88E5',
    },
    submitBtnText: {
        color: '#fff',
        fontWeight: 'bold'
    }
});

export default MedecinForm;
