import { createContext, useState } from 'react'
import './App.css'
import { MyContextProvider } from './components/MyContext'
import MyRoutes from './MyRoutes'

import { Provider } from 'react-redux'

import { store } from './components/Reducer/store'


export const MyThemeContext = createContext()

function App() {
  let [theme, setTheme] = useState('LIGHT')

  return (
    <>
  
      <Provider store={store}>
        {/* <PersistGate loading={null} persistor={persistor}> */}

          <MyThemeContext.Provider value={theme}>
            <MyContextProvider>
              <button className={`btn ${theme === 'LIGHT' ? 'btn-warning' : 'btn-accent'} fixed right-0 top-50`}
                onClick={() => {
                  setTheme(theme === 'LIGHT' ? 'DARK' : 'LIGHT')
                }}>
                {theme}
              </button>
              <MyRoutes />
            </MyContextProvider>
          </MyThemeContext.Provider>
        {/* </PersistGate> */}
      </Provider>

    </>
  )
}

export default App
