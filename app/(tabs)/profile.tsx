import colors from "@/constants/colors";
import * as images from "@/constants/images"
import {Interface} from "@/domain/profile";
import useProfile from "@/hooks/useProfile"
import {useState, useRef} from "react";
/*Post selection image width == 32px, underscore bar width = 80px*/
import {
  ActivityIndicator, 
  Image,
  SafeAreaView,
  Animated,
  Text,
  TouchableWithoutFeedback,
  useColorScheme,
  useWindowDimensions,
  View,
  FlatList,
  TouchableOpacity,
} from "react-native"

var PostSelectionButton = (props:{img:any, changeState: ()=>void;})=>{
  return (
      <TouchableWithoutFeedback  onPress={props.changeState}>
        <Image
          tintColor={useColorScheme()=="dark"?"white":colors["dark-clr"]}
          source={props.img}
          className="w-8 h-8"
        />
      </TouchableWithoutFeedback>
  )
}

var PostCard = (props: {img:any})=>{
  return (
    <TouchableOpacity>
      <Image source={props.img} className="width-[32vw] aspect-video"/>
    </TouchableOpacity>
  )
}

var PostsSelection = (props: {profile: Interface})=>{
  const {0:state, 1:setState} = useState(0);
  const underscoreTranslate = useRef(new Animated.Value(0)).current;
  const postsTranslate = useRef(new Animated.Value(0)).current;
  const screenWidth = useWindowDimensions().width;
  Animated.parallel([
    Animated.timing(underscoreTranslate, {
      toValue: state == 1 ? 0 : (state - 1) * ((screenWidth/2 - 48)/3*2 + 32) ,
      duration: 200,
      useNativeDriver:true,
    }),
    Animated.timing(postsTranslate, {
      toValue: state * screenWidth,
      duration: 200,
      useNativeDriver:true
    })
  ]).start()
  
  return (
    <>
      <View className="flex-row justify-around relative mt-8 pb-3 transition-transform">
        <Animated.View /*Underscore*/ 
          style={
            {
              transform:[
                {translateX: underscoreTranslate}
              ]
            }
          }
          className={"absolute h-1 w-[80px] dark:bg-white bg-dark-clr bottom-0"}
        />
        <PostSelectionButton img={images.grid} changeState={()=>setState(0)} /> 
        <PostSelectionButton img={images.posts} changeState={()=>setState(1)} /> 
        <PostSelectionButton img={images.list} changeState={()=>setState(2)} /> 
      </View>
      <Animated.ScrollView 
        horizontal 
        className="w-[300vw] h-[100%]" 
        style={{transform:[{translateX: postsTranslate}]}
      }>
        <FlatList 
          className="w-[100vw] dark:bg-dark-clr min-h-[100%]"
          data={[] as string[]}
          renderItem={(item)=>{
            return (
              <PostCard img={{uri:item.item}}/>
            )
          }}
          ListEmptyComponent={
            <View className="bg-white flex-1 flex-row justify-center items-center">
              <Text>NO</Text>
            </View>
          }
        />
      </Animated.ScrollView>
    </>
  )
}
const SingleStat = (props: {stat: number, description: string})=>{
  return (
    <View>
      <Text className="dark:text-white font-semibold">{props.stat}</Text>
      <Text className="dark:text-white">{props.description}</Text>
    </View>
  )
}
const EditButton= ({txt} : {txt:string;})=>{
  return (
    <Text 
      className="w-[40%] font-semibold text-center rounded-lg py-1 px-3 border-2 dark:border-white border-dark-clr text-white"
    >{txt}</Text>
  )
}


export default ()=>{
  const gotProfile = useProfile();
  if(gotProfile.error) return (
    <SafeAreaView className="dark:bg-dark-clr">
      <Text className="dark:text-white text-dark-clr">NAH ERROR!!!</Text>
    </SafeAreaView>
  )
  else if(gotProfile.loading) return (
    <SafeAreaView className="dark:bg-dark-clr">
      <ActivityIndicator />
    </SafeAreaView>
  )
  else return (
    <SafeAreaView className="dark:bg-dark-clr">
      <View className="pl-4">
        <View /*HEADER*/className="justify-between" >
          <View /*Nick name*/
            className="flex-row gap-1 items-center"
          >
            <Image 
              source={gotProfile.data.visibleToOthers ? images.openedLock : images.lockedLock}
              className="w-7 h-7 border-6 ring-2"
            />
            <Text
              className="dark:text-white font-bold"
              numberOfLines={1}
            >
              {gotProfile.data.nickname}
            </Text>
          </View>
        </View>
        <View /*Picture and name*/
          className="mt-4 flex-row gap-10 items-center"
        >
          <Image
            className="h-24 w-24 rounded-full"
            source={{uri:gotProfile.data.picture}}
          />
          <View>
            <Text
              className="dark:text-white font-bold"
            >{gotProfile.data.firstName} {gotProfile.data.lastName}</Text>
            <View className="flex-row gap-5">
              <SingleStat description="Posts" stat={gotProfile.data.posts.length}/>
              <SingleStat description="Readers" stat={gotProfile.data.readers.length}/>
              <SingleStat description="Follows" stat={gotProfile.data.follows.length}/>
            </View>
          </View>
        </View>
        <Text
          className="dark:text-white mt-2"
        >{gotProfile.data.biography}</Text>
        <View /*Edit buttons*/
          className="flex-row mt-5 gap-4"
        >
          <EditButton txt="Edit"/>
          <EditButton txt="Share profile" />
        </View>
      </View>
      <PostsSelection profile={gotProfile.data}/>
    </SafeAreaView>
  )
}
