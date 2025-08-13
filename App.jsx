import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './components/LoginScreen';
import DataScreen from './components/DataScreen'; 
import InitScreen from './components/InitScreen';
import DashboardPart1 from './components/DashboardPart1';
import DashboardPart2 from './components/DashboardPart2';

import Part1Ques1 from './components/Part1Ques1';
import Part1Ques2 from './components/Part1Ques2';
import Part1Ques3 from './components/Part1Ques3';
import Part1Ques4 from './components/Part1Ques4';
import Part1Ques5 from './components/Part1Ques5';
import Part1Ques6 from './components/Part1Ques6';
import Part1Ques7 from './components/Part1Ques7';
import Part1Ques8 from './components/Part1Ques8';
import Part1Ques9 from './components/Part1Ques9';
import Part1Ques10 from './components/Part1Ques10';
import Part1Ques11 from './components/Part1Ques11';
import Part1Ques12 from './components/Part1Ques12';
import Part1Ques13 from './components/Part1Ques13';
import Part1Ques14 from './components/Part1Ques14';
import Part1Ques15 from './components/Part1Ques15';
import Part1Ques16 from './components/Part1Ques16';
import Part1Ques17 from './components/Part1Ques17';
import Part1Ques18 from './components/Part1Ques18';
import Part1Ques19 from './components/Part1Ques19';
import Part1Ques20 from './components/Part1Ques20';
import Part1Ques21 from './components/Part1Ques21';
import Part1Ques22 from './components/Part1Ques22';
import Part1Ques23 from './components/Part1Ques23';
import Part1Ques24 from './components/Part1Ques24';
import Part1Ques25 from './components/Part1Ques25';
import Part1Ques26 from './components/Part1Ques26';
import Part1Ques27 from './components/Part1Ques27';
import Part1Ques28 from './components/Part1Ques28';
import Part1Ques29 from './components/Part1Ques29';
import Part1Ques30 from './components/Part1Ques30';
import Part1Ques31 from './components/Part1Ques31';


import Part2Ques1 from './components/Part2Ques1';
import Part2Ques2 from './components/Part2Ques2';
import Part2Ques3 from './components/Part2Ques3';
import Part2Ques4 from './components/Part2Ques4';
import Part2Ques5 from './components/Part2Ques5';
import Part2Ques6 from './components/Part2Ques6';
import Part2Ques7 from './components/Part2Ques7';
import Part2Ques8 from './components/Part2Ques8';
import Part2Ques9 from './components/Part2Ques9';
import Part2Ques10 from './components/Part2Ques10';
import Part2Ques11 from './components/Part2Ques11';
import Part2Ques12 from './components/Part2Ques12';
import Part2Ques13 from './components/Part2Ques13';



const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="DataScreen" component={DataScreen} />
        <Stack.Screen name="InitScreen" component={InitScreen} />
        <Stack.Screen name="DashboardPart1" component={DashboardPart1} />
        <Stack.Screen name="DashboardPart2" component={DashboardPart2} />

        <Stack.Screen name="Part1Ques1" component={Part1Ques1} />
        <Stack.Screen name="Part1Ques2" component={Part1Ques2} />
        <Stack.Screen name="Part1Ques3" component={Part1Ques3} />
        <Stack.Screen name="Part1Ques4" component={Part1Ques4} />
        <Stack.Screen name="Part1Ques5" component={Part1Ques5} />
        <Stack.Screen name="Part1Ques6" component={Part1Ques6} />
        <Stack.Screen name="Part1Ques7" component={Part1Ques7} />
        <Stack.Screen name="Part1Ques8" component={Part1Ques8} />
        <Stack.Screen name="Part1Ques9" component={Part1Ques9} />
        <Stack.Screen name="Part1Ques10" component={Part1Ques10} />
        <Stack.Screen name="Part1Ques11" component={Part1Ques11} />
        <Stack.Screen name="Part1Ques12" component={Part1Ques12} />
        <Stack.Screen name="Part1Ques13" component={Part1Ques13} />
        <Stack.Screen name="Part1Ques14" component={Part1Ques14} />
        <Stack.Screen name="Part1Ques15" component={Part1Ques15} />
        <Stack.Screen name="Part1Ques16" component={Part1Ques16} />
        <Stack.Screen name="Part1Ques17" component={Part1Ques17} />
        <Stack.Screen name="Part1Ques18" component={Part1Ques18} />
        <Stack.Screen name="Part1Ques19" component={Part1Ques19} />
        <Stack.Screen name="Part1Ques20" component={Part1Ques20} />
        <Stack.Screen name="Part1Ques21" component={Part1Ques21} />
        <Stack.Screen name="Part1Ques22" component={Part1Ques22} />
        <Stack.Screen name="Part1Ques23" component={Part1Ques23} />
        <Stack.Screen name="Part1Ques24" component={Part1Ques24} />
        <Stack.Screen name="Part1Ques25" component={Part1Ques25} />
        <Stack.Screen name="Part1Ques26" component={Part1Ques26} />
        <Stack.Screen name="Part1Ques27" component={Part1Ques27} />
        <Stack.Screen name="Part1Ques28" component={Part1Ques28} />
        <Stack.Screen name="Part1Ques29" component={Part1Ques29} />
        <Stack.Screen name="Part1Ques30" component={Part1Ques30} />
        <Stack.Screen name="Part1Ques31" component={Part1Ques31} />


        <Stack.Screen name="Part2Ques1" component={Part2Ques1} />
        <Stack.Screen name="Part2Ques2" component={Part2Ques2} />
        <Stack.Screen name="Part2Ques3" component={Part2Ques3} />
        <Stack.Screen name="Part2Ques4" component={Part2Ques4} />
        <Stack.Screen name="Part2Ques5" component={Part2Ques5} />
        <Stack.Screen name="Part2Ques6" component={Part2Ques6} />
        <Stack.Screen name="Part2Ques7" component={Part2Ques7} />
        <Stack.Screen name="Part2Ques8" component={Part2Ques8} />
        <Stack.Screen name="Part2Ques9" component={Part2Ques9} />
        <Stack.Screen name="Part2Ques10" component={Part2Ques10} />
        <Stack.Screen name="Part2Ques11" component={Part2Ques11} />
        <Stack.Screen name="Part2Ques12" component={Part2Ques12} />
        <Stack.Screen name="Part2Ques13" component={Part2Ques13} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
