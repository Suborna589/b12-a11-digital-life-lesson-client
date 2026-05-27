import React from 'react';
import { AuthContext } from '../AuthContext/AuthContext';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../Firebase/Firebase.init';

const AuthProvider = ({children}) => {
    const SignUpUser = (email,password)=>{
        return createUserWithEmailAndPassword(auth, email, password)
    } 

    const SignInUser =(email,password)=>{
        return signInWithEmailAndPassword(auth,  email, password)

    }

    const authInfo = {
        SignUpUser,
        SignInUser,

    }
    return (
        <AuthContext value={authInfo} >
            {children}

        </AuthContext>
    );
};

export default AuthProvider;