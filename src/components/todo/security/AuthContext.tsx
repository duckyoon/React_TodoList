import React, { createContext, useContext, useState } from 'react';

// 1. Context 데이터 타입 정의
type AuthContextType = {
    number: number;
    setNumber: React.Dispatch<React.SetStateAction<number>>; // setNumber는 선택적 함수로 정의
    isAuthenticated?: boolean; // 선택적 속성으로 정의
    setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>; // 선택적 함수로 정의
}

// 2. Context 생성 (초기값은 null로 싯작, 단 타입 단언 필요)
export const AuthContext = createContext<AuthContextType | undefined>(undefined);


// 어떤 클래스에서 authContext를 사용하고 싶다면, useAuth 훅을 사용하여 접근할 수 있습니다.
export const useAuth = () => {
    const constext = useContext(AuthContext);
    if (!constext) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return constext;
}

// 3. Props 타입 정의
type AuthProviderProps = {
    children: React.ReactNode; // children은 React 컴포넌트의 자식 요소를 의미
}

// 4. Provider 컴포넌트 정의
export default function AuthProvider({children }: AuthProviderProps) {
    // AuthProvider 하위의 모든 컴포넌트카 children이 된다.

    const [number, setNumber] = useState(0)

    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // setInterval(() => {
    //     setNumber(prevNumber => prevNumber + 1), 10000;
    // })

    // const valueToBoShared = { number,setNumber,  isAuthenticated, setIsAuthenticated }

    return (
        <AuthContext.Provider value={ { number,setNumber,  isAuthenticated, setIsAuthenticated } }>
            {/* 하위 컴포넌트에 value 공유 */}
            {children}
        </AuthContext.Provider>
    );
}