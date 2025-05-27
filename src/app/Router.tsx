import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';

import BottomBar from '@/shared/components/BottomBar';

import HomePage from '@/features/home/pages/HomePage';
import RegisterPage from '@/features/register_food/pages/RegisterPage';
import MyPage from '@/features/my/pages/MyPage';
import GlucoseReportPage from '@/features/glucoseReport/pages/GlucoseReportPage';
import DietReportPage from '@/features/dietReport/pages/DietReportPage';
import MealDetailPage from '@/features/dietReport/pages/MealDetailPage';
import GoalPage from '@/features/my/pages/GoalPage';

const Tab = createBottomTabNavigator();
const ReportStack = createStackNavigator();
const HomeStack = createStackNavigator();
const MyPageStack = createStackNavigator();

// 리포트 탭에 연결된 Stack
function ReportStackPage() {
  return (
    <ReportStack.Navigator screenOptions={{headerShown: false}}>
      <ReportStack.Screen
        name="GlucoseReportPage"
        component={GlucoseReportPage}
      />
      <ReportStack.Screen name="DietReportPage" component={DietReportPage} />
      <ReportStack.Screen name="MealDetailPage" component={MealDetailPage} />
    </ReportStack.Navigator>
  );
}

// 홈 탭에 연결된 Stack
function HomeStackPage() {
  return (
    <HomeStack.Navigator screenOptions={{headerShown: false}}>
      <HomeStack.Screen name="HomePage" component={HomePage} />
    </HomeStack.Navigator>
  );
}

// 마이페이지 탭에 연결된 Stack
function MyPageStackPage() {
  return (
    <MyPageStack.Navigator screenOptions={{headerShown: false}}>
      <MyPageStack.Screen name="MyPageMain" component={MyPage} />
      <MyPageStack.Screen name="GoalPage" component={GoalPage} />
    </MyPageStack.Navigator>
  );
}

// 전체 탭 네비게이터
export default function Router() {
  return (
    <Tab.Navigator
      tabBar={props => <BottomBar {...props} />}
      screenOptions={{headerShown: false}}>
      <Tab.Screen name="홈" component={HomeStackPage} />
      <Tab.Screen name="리포트" component={ReportStackPage} />
      <Tab.Screen name="식단등록" component={RegisterPage} />
      <Tab.Screen name="마이" component={MyPageStackPage} />
    </Tab.Navigator>
  );
}
