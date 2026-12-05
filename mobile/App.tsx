import React, { useEffect, useRef, useState } from "react";
import {
  BackHandler,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

const SITE_URL = "https://smartbiz.org.uz/";

export default function App() {
  const webViewRef = useRef<WebView>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected !== false);
    });

    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      if (Platform.OS === "android" && canGoBack) {
        webViewRef.current?.goBack();
        return true;
      }
      return false;
    });

    return () => {
      unsubscribe();
      subscription.remove();
    };
  }, [canGoBack]);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#2563eb" />
      <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
        {isConnected ? (
          <WebView
            key={reloadKey}
            ref={webViewRef}
            source={{ uri: SITE_URL }}
            style={styles.webView}
            onNavigationStateChange={(state) => setCanGoBack(state.canGoBack)}
            onError={() => setIsConnected(false)}
            sharedCookiesEnabled
            thirdPartyCookiesEnabled
            javaScriptEnabled
            domStorageEnabled
            allowsBackForwardNavigationGestures
            setSupportMultipleWindows={false}
            originWhitelist={["https://*", "http://*"]}
          />
        ) : (
          <View style={styles.offline}>
            <Text style={styles.title}>Internet aloqasi yo&apos;q</Text>
            <Text style={styles.message}>Internetga ulangach ilovani yangilang.</Text>
            <Text
              style={styles.retry}
              onPress={() => {
                setIsConnected(true);
                setReloadKey((key) => key + 1);
              }}
            >
              Qayta yuklash
            </Text>
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563eb",
  },
  webView: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  offline: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8fafc",
    padding: 24,
  },
  title: {
    color: "#0f172a",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 8,
  },
  message: {
    color: "#64748b",
    fontSize: 16,
    textAlign: "center",
  },
  retry: {
    marginTop: 20,
    backgroundColor: "#2563eb",
    color: "#ffffff",
    borderRadius: 10,
    paddingHorizontal: 24,
    paddingVertical: 12,
    fontWeight: "700",
  },
});
