import React from 'react';
import { SafeAreaView, StyleSheet, View, Platform } from 'react-native';
import { MedecinProvider } from './src/context/MedecinContext';
import MedecinsScreen from './src/screens/MedecinsScreen';
import StatisticsScreen from './src/screens/StatisticsScreen';
import NavBar from './src/components/NavBar';
import Sidebar from './src/components/Sidebar';
import BottomTab from './src/components/BottomTab';

export default function App() {
  const [currentRoute, setCurrentRoute] = React.useState('medecins');

  const renderScreen = () => {
    switch (currentRoute) {
      case 'statistics':
        return <StatisticsScreen />;
      case 'medecins':
      default:
        return <MedecinsScreen />;
    }
  };

  return (
    <MedecinProvider>
      <SafeAreaView style={styles.safeArea}>
        <NavBar />
        <View style={styles.mainLayout}>
          {Platform.OS === 'web' && (
            <Sidebar currentRoute={currentRoute} onNavigate={setCurrentRoute} />
          )}
          <View style={styles.contentArea}>
            {renderScreen()}
          </View>
        </View>
        {Platform.OS !== 'web' && (
          <BottomTab currentRoute={currentRoute} setCurrentRoute={setCurrentRoute} />
        )}
      </SafeAreaView>
    </MedecinProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f4f7f6' },
  mainLayout: { flex: 1, flexDirection: 'row' },
  contentArea: { flex: 1, backgroundColor: '#f4f7f6' },
});
