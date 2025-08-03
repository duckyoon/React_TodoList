import React, { createContext, useState } from 'react';

// 1. Context 데이터 타입 정의
type AuthContextType = {
    number: number;
    setNumber?: React.Dispatch<React.SetStateAction<number>>; // setNumber는 선택적 함수로 정의
}

// 2. Context 생성 (초기값은 null로 싯작, 단 타입 단언 필요)
export const AuthContext = createContext<AuthContextType | undefined>(undefined);


// 3. Props 타입 정의
type AuthProviderProps = {
    children: React.ReactNode; // children은 React 컴포넌트의 자식 요소를 의미
}

// 4. Provider 컴포넌트 정의
export default function AuthProvider({children }: AuthProviderProps) {
    // AuthProvider 하위의 모든 컴포넌트카 children이 된다.

    const [number, setNumber] = useState(5)

    return (
        <AuthContext.Provider value={{ number, setNumber }}>
            {children}
        </AuthContext.Provider>
    );
}