import { FC, useState } from 'react';
import './TodoApp.css';

const TodoApp: FC = () => {
    return (
        <div className="TodoApp">
            <h1>Todo Management Application</h1>
            <LoginComponent />
            {/* <WelcomeComponent /> */}
        </div>
    );
};

export default TodoApp;

const LoginComponent: FC = () => {

    const [username, setUsername] = useState('junes');
    const [password, setPassword] = useState('');
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const [showErrorMessage, setShowErrorMessage] = useState(false);

    function handleUsernameChange(event: React.ChangeEvent<HTMLInputElement>) {
        setUsername(event.target.value);
    }

    function handlePasswordChange(event: React.ChangeEvent<HTMLInputElement>) {
        setPassword(event.target.value);
    }

    function handleSubmit() {
        console.log('Username:', username);
        console.log('Password:', password);
        if (username === 'junes' && password === '1234') {
            setShowSuccessMessage(true);
            setShowErrorMessage(false);
            alert('Login Successful');
        } else {
            alert('Login Failed');
            setShowSuccessMessage(false);
            setShowErrorMessage(true);
        }
    }

    
    function SuccessMessageComponent() {
        if (showSuccessMessage) {
            return <div className='successMessage'>Authenticated Successfully</div>;
        }  
        return null;
    }

    function ErrorMessageComponent() {
        if (showErrorMessage) {
            return <div className='errorMessage'>Authenticated Failed. Please check your credentials.</div>;
        }  
        return null;
    }

    return (
        <div className="Login">
            <SuccessMessageComponent />     
            <ErrorMessageComponent />
            <div className='LoginForm'>
                <div>
                    <label htmlFor="">User Name</label>
                    <input type="text" name="username" id="username" value={username} onChange={handleUsernameChange} />
                </div>
                <div>
                    <label htmlFor="">Password</label>
                    <input type="Password" name="Password" id="username" value={password} onChange={handlePasswordChange} />
                </div>
                <div>
                    <button type="button" name='login' onClick={handleSubmit}>login</button>
                </div>
            </div>
        </div>
    )
}


const WelcomeComponent: FC = () => {
    return (
        <div className="Welcome">
            <h2>Welcome Component</h2>
        </div>
    )
}