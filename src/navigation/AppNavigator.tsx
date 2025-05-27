import {createStackNavigator} from '@react-navigation/stack';
import SignUpPage from '@/features/user/pages/SignUpPage';
import Router from '@/app/Router';

const RootStack = createStackNavigator();

export default function AppNavigator() {
  return (
    <RootStack.Navigator screenOptions={{headerShown: false}}>
      <RootStack.Screen name="SignUp" component={SignUpPage} />
      <RootStack.Screen name="MainApp" component={Router} />
    </RootStack.Navigator>
  );
}
