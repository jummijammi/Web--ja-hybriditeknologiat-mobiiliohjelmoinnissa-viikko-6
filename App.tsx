import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [barcode, setBarcode] = useState<string>("");

  if (!permission) {
    return <View />;
  }
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>Camera permission is needed</Text>
        <Button title="Allow camera" onPress={requestPermission} />
      </View>
    );
  }

  const scanBarcode = (result: BarcodeScanningResult) => {
    setBarcode(result.data);
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8"],
        }}
        onBarcodeScanned={scanBarcode}
      />
      <Text style={styles.text}>Barcode: {barcode}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  camera: {
    flex: 1,
  },
  text: {
    fontSize: 24,
    textAlign: 'center',
    padding: 30,
    paddingBottom: 80,
  },
});
