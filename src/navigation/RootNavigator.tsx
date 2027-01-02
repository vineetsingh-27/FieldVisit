import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../features/auth/screens/LoginScreen';
import { createStaticNavigation, StaticParamList } from '@react-navigation/native';
import VisitScreen from '../features/visits/VisitScreen';

const RootStack = createNativeStackNavigator({
  initialRouteName: 'Login',
  screens: {
    Login: {
      screen: LoginScreen,
      options: {
        headerShown: false,
      },
    },
    Visit: {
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