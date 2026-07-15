import Login from "./Login"
import { useSelector, useDispatch } from "react-redux"
import { logout } from "./features/authSlice"

function App() {

  const user = useSelector(state => state.auth)
  const dispatch = useDispatch()

  if (!user.isLogin) {
    return (
      <div>
        <Login />
      </div>
    )
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-lg text-center">
        <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-blue-100 flex items-center justify-center">
          <span className="text-3xl font-bold text-blue-600">
            {user.user.name.charAt(0).toUpperCase()}
          </span>
        </div>

        <h1 className="text-3xl font-bold text-gray-800">
          Welcome,{" "}
          <span className="text-blue-600">{user.user.name}</span>
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome! You have successfully logged in. 
        </p>

        <button
          onClick={() => dispatch(logout())}
          className="mt-8 w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition duration-200 shadow-md hover:shadow-lg"
        >
          Logout
        </button>
      </div>
    </div>

  )
}
export default App
