import React, { createContext, useState, useEffect, useContext } from 'react';
import { getMedecins, createMedecin, updateMedecin, deleteMedecin } from '../api';

const MedecinContext = createContext();

export const MedecinProvider = ({ children }) => {
    const [medecins, setMedecins] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchMedecins = async () => {
        setLoading(true);
        try {
            const response = await getMedecins();
            setMedecins(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMedecins();
    }, []);

    const handleCreateOrUpdate = async (medecin, selectedId = null) => {
        try {
            if (selectedId) {
                await updateMedecin(selectedId, medecin);
            } else {
                await createMedecin(medecin);
            }
            fetchMedecins();
        } catch (err) {
            console.error(err);
            throw err;
        }
    };

    const handleRemove = async (id) => {
        try {
            await deleteMedecin(id);
            fetchMedecins();
        } catch (error) {
            console.error(error);
            throw error;
        }
    };

    return (
        <MedecinContext.Provider value={{
            medecins,
            loading,
            fetchMedecins,
            handleCreateOrUpdate,
            handleRemove
        }}>
            {children}
        </MedecinContext.Provider>
    );
};

export const useMedecins = () => useContext(MedecinContext);
