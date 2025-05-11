import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import BottomBar from '@/shared/components/BottomBar';
import HomeScreen from '@/features/home/pages/HomeScreen';
import ReportScreen from '@/features/report/pages/ReportScreen';
import RegisterScreen from '@/features/register_food/pages/RegisterScreen';
import ChallengeScreen from '@/features/challenge/pages/ChallengeScreen';
import MyScreen from '@/features/my/pages/MyScreen';

const DummyScreen = () => null;

const Tab = createBottomTabNavigator();

export default function Router() {
  return (
    <Tab.Navigator
      tabBar={props => <BottomBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="홈" component={HomeScreen} />
      <Tab.Screen name="리포트" component={ReportScreen} />
      <Tab.Screen name="식단등록" component={RegisterScreen} />
      <Tab.Screen name="챌린지" component={ChallengeScreen} />
      <Tab.Screen name="마이" component={MyScreen} />
    </Tab.Navigator>
  );
}
