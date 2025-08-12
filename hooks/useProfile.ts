import {useState} from "react";
import type {Interface} from "../domain/profile.d.ts";
export default (): 
{
  loading: false;
  error: true;
  data:null;
}|{
  loading: false;
  error: false;
  data: Interface
}|{
  loading: true;
  error: false;
  data:null
} =>{
  const {0:data, 1:setData} = useState<Interface|null>(null);
  const {0:timeout, 1:setTimeoutState} = useState<number>(0);
  if(!timeout) setTimeoutState(setTimeout(()=>{
    console.log("Got timeout");
    setData({
      posts:[],
      _id:"qwerty",
      follows: ["1","2","3"],
      readers: ["1", "2"],
      biography: "Web developer",
      firstName: "Daniel",
      lastName: "Diril",
      nickname: "someone_in_the_universe",
      picture: "https://th.bing.com/th/id/OIP.1Zgnp4nxblMsqp1FSYNGJwHaHa?w=176&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
      visibleToOthers: false
    });
  }, 1000));
  if(!data)return {
    loading:true,
    error:false,
    data:null
  }
  return {
    loading: false,
    error: false,
    data
  }
}
