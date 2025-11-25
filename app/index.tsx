import { Text, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { appStyles } from "@/constants/app-styles";
import { AppConfig } from "@/constants/app-config";
import { AccountFeatureIndex } from "@/features/account/account-feature-index";
import { NetworkFeatureIndex } from "@/features/network/network-feature-index";

export default function HomeScreen() {
  return (
    <SafeAreaView style={appStyles.screen}>
      <View style={appStyles.stack}>
        <Text style={appStyles.title}>App Config</Text>
        <View style={appStyles.card}>
          <Text>
            Name <Text style={{ fontWeight: 'bold' }}>{AppConfig.name}</Text>
          </Text>
          <Text>
            URL <Text style={{ fontWeight: 'bold' }}>{AppConfig.uri}</Text>
          </Text>
        </View>
        <AccountFeatureIndex />
        <NetworkFeatureIndex />
      </View>
    </SafeAreaView>
  );
}
