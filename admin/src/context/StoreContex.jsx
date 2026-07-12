import React from 'react'
import { createContext } from 'react'
export const StroeDataContext = createContext(null)

const StoreContexProvider = ({ children }) => {
    const url = "http://localhost:4000"
    const contextValues = {url}

    return (
        <div>
            <StroeDataContext.Provider value={contextValues}>
                {children}
            </StroeDataContext.Provider>
        </div>
    )
}
export default StoreContexProvider;

