import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ScrollView, Modal, Platform } from 'react-native';
import MedecinForm from '../components/MedecinForm';
import { useMedecins } from '../context/MedecinContext';

const MedecinsScreen = () => {
    const { medecins, handleCreateOrUpdate, handleRemove } = useMedecins();
    const [selectedMedecin, setSelectedMedecin] = useState(null);
    const [isFormModalVisible, setIsFormModalVisible] = useState(false);
    const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
    const [medecinToDelete, setMedecinToDelete] = useState(null);

    const onSubmit = async (medecin) => {
        try {
            await handleCreateOrUpdate(medecin, selectedMedecin?.id);
            setIsFormModalVisible(false);
            setSelectedMedecin(null);
        } catch (err) {
            alert("Erreur lors de la sauvegarde: " + (err.response?.data?.error || err.message));
        }
    };

    const handleEditPress = (item) => {
        setSelectedMedecin(item);
        setIsFormModalVisible(true);
    };

    const handleDeletePress = (item) => {
        setMedecinToDelete(item);
        setIsDeleteModalVisible(true);
    };

    const confirmDelete = async () => {
        if (medecinToDelete) {
            try {
                await handleRemove(medecinToDelete.id);
            } catch (error) {
                alert("Erreur lors de la suppression.");
            }
        }
        setIsDeleteModalVisible(false);
        setMedecinToDelete(null);
    };

    const renderItem = ({ item }) => {
        const prestation = item.nombre_de_jours * item.taux_journalier;
        return (
            <View style={styles.listItem}>
                <View style={styles.info}>
                    <Text style={styles.name}>{item.numMed ? `${item.numMed} - ` : ''}{item.nom}</Text>
                    <Text style={styles.details}>Jours: {item.nombre_de_jours} | Taux: {item.taux_journalier} Ar/j</Text>
                    <Text style={styles.prestation}>Prestation: {prestation.toLocaleString('fr-FR')} Ar</Text>
                </View>
                <View style={styles.listActions}>
                    <TouchableOpacity style={[styles.btn, styles.editBtn]} onPress={() => handleEditPress(item)}>
                        <Text style={styles.btnText}>Modifier</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.btn, styles.delBtn]} onPress={() => handleDeletePress(item)}>
                        <Text style={styles.btnText}>Supprimer</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.pageHeader}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <View>
                            <Text style={styles.mainTitle}>Gestion des Médecins</Text>
                            <Text style={styles.subTitle}>Visualisez et gérez vos enregistrements</Text>
                        </View>
                        <TouchableOpacity
                            style={[styles.btn, styles.addBtn]}
                            onPress={() => { setSelectedMedecin(null); setIsFormModalVisible(true); }}
                        >
                            <Text style={styles.btnText}>+ Ajouter</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.contentRow}>
                    <View style={styles.leftColumn}>
                        <View style={styles.sectionHeaderContainer}>
                            <Text style={styles.sectionTitle}>Liste Enregistrée</Text>
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{medecins.length}</Text>
                            </View>
                        </View>
                        <FlatList
                            data={medecins}
                            keyExtractor={item => item.id.toString()}
                            renderItem={renderItem}
                            scrollEnabled={false}
                            ListEmptyComponent={<Text style={styles.emptyText}>Aucun médecin enregistré pour l'instant.</Text>}
                        />
                    </View>
                </View>
            </ScrollView>

            {/* Modals */}
            <Modal visible={isFormModalVisible} transparent animationType="slide">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>{selectedMedecin ? 'Modifier' : 'Nouveau'}</Text>
                        <MedecinForm onSubmit={onSubmit} selected={selectedMedecin} onCancel={() => setIsFormModalVisible(false)} />
                    </View>
                </View>
            </Modal>

            <Modal visible={isDeleteModalVisible} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalDeleteContent}>
                        <Text style={styles.modalTitle}>Confirmer</Text>
                        <Text style={styles.modalText}>Supprimer "{medecinToDelete?.nom}" ?</Text>
                        <View style={styles.modalActions}>
                            <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={() => setIsDeleteModalVisible(false)}>
                                <Text style={styles.cancelBtnText}>Non</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.btn, styles.delConfirmBtn]} onPress={confirmDelete}>
                                <Text style={styles.btnText}>Oui</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f4f7f6' },
    scrollContent: { padding: 20 },
    pageHeader: { marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#dcdde1', paddingBottom: 15 },
    mainTitle: { fontSize: 24, fontWeight: '800', color: '#2c3e50' },
    subTitle: { fontSize: 14, color: '#7f8c8d' },
    contentRow: { gap: 20 },
    leftColumn: { flex: 1 },
    sectionHeaderContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: '#34495e', marginRight: 15 },
    badge: { backgroundColor: '#1E88E5', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 10 },
    badgeText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
    listItem: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', elevation: 2 },
    info: { flex: 1 },
    name: { fontSize: 16, fontWeight: '700', color: '#1a252f' },
    details: { fontSize: 12, color: '#7f8c8d' },
    prestation: { fontSize: 14, fontWeight: '800', color: '#2ecc71', marginTop: 4 },
    listActions: { flexDirection: 'row', gap: 5, alignItems: 'center' },
    btn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6 },
    addBtn: { backgroundColor: '#1E88E5' },
    editBtn: { backgroundColor: '#f39c12' },
    delBtn: { backgroundColor: '#e74c3c' },
    cancelBtn: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#bdc3c7' },
    delConfirmBtn: { backgroundColor: '#e74c3c' },
    btnText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
    cancelBtnText: { color: '#7f8c8d', fontWeight: 'bold' },
    emptyText: { textAlign: 'center', marginTop: 20, color: '#95a5a6', fontStyle: 'italic' },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 20 },
    modalContent: { backgroundColor: '#fff', width: '100%', maxWidth: 400, borderRadius: 15, padding: 20 },
    modalDeleteContent: { backgroundColor: '#fff', width: '100%', maxWidth: 300, borderRadius: 15, padding: 20, alignItems: 'center' },
    modalTitle: { fontSize: 18, fontWeight: '700', marginBottom: 15 },
    modalText: { marginBottom: 20 },
    modalActions: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', gap: 10 }
});

export default MedecinsScreen;
