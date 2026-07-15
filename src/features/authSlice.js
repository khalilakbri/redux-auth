import { createSlice } from "@reduxjs/toolkit"

const authSlice = createSlice({
    name:"auth",
    initialState:{
        isLogin:false,
        user:{name:null,id:null}
    },
    reducers:{
        login:(state,action)=>{
            state.isLogin=true
            state.user=action.payload
        },
        logout:(state)=>{
            state.isLogin=false
            state.user.name=null
            state.user.id=null
        }
    }
})

export const {login, logout} = authSlice.actions
export default authSlice.reducer // share the state

// action:{
//     payload:{
//         name:"Ali",
//         id:50
//     }
// }