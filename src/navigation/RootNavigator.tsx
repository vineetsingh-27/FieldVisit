import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../features/auth/screens/LoginScreen';
import { createStaticNavigation, StaticParamList } from '@react-navigation/native';
import VisitScreen from '../features/visits/VisitScreen';
import {useAuth} from '../features/auth/AuthContext';

function useIsSignedIn() {
  const {isSignedIn} = useAuth();
  return isSignedIn;
}

function useIsSignedOut() {
  return !useIsSignedIn();
}

const RootStack = createNativeStackNavigator({
  screens: {
    Login: {
      if: useIsSignedOut,
      screen: LoginScreen,
      options: {
        headerShown: false,
      },
    },
    Visit: {
      if: useIsSignedIn,
      screen: VisitScreen,
    },
  },
});

type RootStackParamList = StaticParamList<typeof RootStack>

declare global{
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList{}
    }
}

const Navigation = createStaticNavigation(RootStack);

export default Navigation;