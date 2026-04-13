// import React from 'react';
// import { SafeAreaView, Text, StyleSheet, View } from 'react-native';

// const App = () => {
//   return (
//     <SafeAreaView style={styles.container}>
//       <Text style={styles.title}>Alhamdulillah Bisa!</Text>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   title: { fontSize: 20, fontWeight: 'bold' },
// });

// export default App;

import 'react-native-gesture-handler'; // WAJIB ada di baris paling atas!
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
