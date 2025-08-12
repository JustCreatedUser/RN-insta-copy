import {Tabs} from "expo-router";
import { ImageBackground, useColorScheme } from "react-native";
import * as images from "@/constants/images";
import colors from "@/constants/colors";
interface TabBarIconProps{
  focused:boolean;
  icon: any;
}
const TabBarIcon = (props: TabBarIconProps)=>{
  return (
    <ImageBackground 
      className={"z-0 h-8 w-8"} 
      source={props.icon} 
      tintColor={props.focused ? "grey" : useColorScheme() == "dark" ? "white" : undefined}
    />
  )
}

export default ()=>{
  return (
    <>
      <Tabs
        screenOptions={{
          tabBarShowLabel:false,
          headerShown:false,
          tabBarStyle: {
            backgroundColor: useColorScheme() == "dark" ? colors["dark-clr"] : undefined
        }
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            tabBarIcon : (props)=>(<TabBarIcon focused={props.focused} icon={images.home} />),
          }}
        />
        <Tabs.Screen 
          name="search"
          options={{
            tabBarIcon: (props)=>(<TabBarIcon focused={props.focused} icon={images.search}/>)
          }}
        />
        <Tabs.Screen 
          name="shorts"
          options={{
            tabBarIcon: (props)=>(<TabBarIcon focused={props.focused} icon={images.shorts}/>)
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            tabBarIcon: (props)=>(<TabBarIcon focused={props.focused} icon={images.profile} />)
          }}
        />
      </Tabs>
    </>
  )
}
