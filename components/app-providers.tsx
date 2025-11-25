import { ReactNode } from 'react';
import { MobileWalletAdapterProvider } from '@wallet-ui/react-native-web3js';
import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NetworkProvider } from "@/features/network/network-provider";

const queryClient = new QueryClient();
const clusterId = 'solana:devnet'
const endpoint = 'https://api.devnet.solana.com'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <NetworkProvider>
        <ThemeProvider value={DefaultTheme}>
          <MobileWalletAdapterProvider
            clusterId={clusterId}
            endpoint={endpoint}
            identity={{ name: 'Wallet UI Example Web3js Expo' }}
          >
            {children}
          </MobileWalletAdapterProvider>
        </ThemeProvider>
      </NetworkProvider>
    </QueryClientProvider>
  )
}
