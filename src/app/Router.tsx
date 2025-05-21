import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import BottomBar from '@/shared/components/BottomBar';
import HomePage from '@/features/home/pages/HomePage';
import RegisterPage from '@/features/register_food/pages/RegisterPage';
import ChallengePage from '@/features/challenge/pages/ChallengePage';
import MyPage from '@/features/my/pages/MyPage';
import GlucoseReportPage from '@/features/glucoseReport/pages/GlucoseReportPage';
import DietReportPage from '@/features/dietReport/pages/DietReportPage';
import MealDetailPage from '@/features/dietReport/pages/MealDetailPage';
import GoalPage from '@/features/my/pages/GoalPage';

const Tab = createBottomTabNavigator();
const ReportStack = createStackNavigator();
const HomeStack = createStackNavigator();
const MyPageStack = createStackNavigator();

function ReportStackPage() {
  return (
    <ReportStack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName="GlucoseReportPage">
      <ReportStack.Screen
        name="GlucoseReportPage"
        component={GlucoseReportPage}
      />
      <ReportStack.Screen name="DietReportPage" component={DietReportPage} />
      <ReportStack.Screen name="MealDetailPage" component={MealDetailPage} />
      {/* <ReportStack.Screen name="TestPage" component={TestPage} /> */}
    </ReportStack.Navigator>
  );
}

function HomeStackPage() {
  return (
    <HomeStack.Navigator screenOptions={{headerShown: false}}>
      <HomeStack.Screen name="HomePage" component={HomePage} />
    </HomeStack.Navigator>
  );
}

function MyPageStackPage() {
  return (
    <MyPageStack.Navigator screenOptions={{headerShown: false}}>
      <MyPageStack.Screen name="MyPageMain" component={MyPage} />
      <MyPageStack.Screen name="GoalPage" component={GoalPage} />
    </MyPageStack.Navigator>
  );
}

export default function Router() {
  return (
    <Tab.Navigator
      tabBar={props => <BottomBar {...props} />}
      screenOptions={{headerShown: false}}>
      <Tab.Screen name="홈" component={HomeStackPage} />
      <Tab.Screen name="리포트" component={ReportStackPage} />
      <Tab.Screen name="식단등록" component={RegisterPage} />
      <Tab.Screen name="챌린지" component={ChallengePage} />
      <Tab.Screen name="마이" component={MyPageStackPage} />
    </Tab.Navigator>
  );
}
