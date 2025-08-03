import { FC, useState } from 'react';
import './TodoApp.css';

import { BrowserRouter, Routes, Route, useNavigate, useParams, Link } from 'react-router-dom';

const TodoApp: FC = () => {
    return (
        <div className="TodoApp">
            <BrowserRouter>
                <HeaderComponent />
                <Routes>
                    {/* 여기에 라우트 컴포넌트를 추가할 수 있습니다. */}
                    <Route path='/' element={<LoginComponent />} />
                    <Route path='/login' element={<LoginComponent />} />
                    <Route path='/welcome/:username' element={<WelcomeComponent/>} />
                    <Route path='/todos' element={<ListTodoComponent/>} />
                    <Route path='/logout' element={<LogoutComponent/>} />
                    {/* Route 중 해당하는 경로가 없으면 error로 이동 */}
                    <Route path='*' element={<ErrorComponent/>} />
                </Routes>
                <FooterComponent />
            </BrowserRouter>
        </div>
    );
};

export default TodoApp;

const LoginComponent: FC = () => {

    const [username, setUsername] = useState('junes');
    const [password, setPassword] = useState('');
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);
    const [showErrorMessage, setShowErrorMessage] = useState(false);
    const navigate = useNavigate();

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
            navigate(`/welcome/${username}`); // 로그인 성공 시 Welcome 페이지로 이동
        } else {
            alert('Login Failed');
            setShowSuccessMessage(false);
            setShowErrorMessage(true);
        }
    }
    
    return (
        <div className="Login">
            <div className='container'>
                <h1>Go Login!</h1>
                {/* 각 메시지가 true 일 때만 UI에 표시 */}
                {showSuccessMessage && <div className='successMessage'>Authenticated Successfully</div>}
                {showErrorMessage && <div className='errorMessage'>Authenticated Failed. Please check your credentials.</div>}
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
        </div>
    )
}


const WelcomeComponent: FC = () => {

    const {username} = useParams<{ username: string }>();

    console.log(username);

    return (
        <div className="Welcome">
            <div className='container'>
                <h1>Welcome {username}</h1>
                <div>
                    {/* Link를 사용해 특정 컴포넌트만 새로고침. */}
                    Manage Your todos. <Link to="/todos">Click here </Link> to see your todos.
                </div>
            </div>
        </div>
    )
}

const ErrorComponent: FC = () => {
    return (
        <div className="Error">
            <h2>We are working really hard!</h2>
            <div>Apologies for the 404 Erorrs.</div>
        </div>
    )
}

const ListTodoComponent: FC = () => {

    const today = new Date();
    const targetDate = new Date(today.getFullYear() + 12, today.getMonth(), today.getDate());

    const todos = [
        {id:1, description: 'Learn React', done: false, targetDate: targetDate },
        {id:2, description: 'Learn Java', done: false, targetDate: targetDate},
        {id:3, description: 'Learn Spring', done: false, targetDate: targetDate},
    ]

    return (
        <div className='container'>
            <h2>Things you want to do!</h2>
            <div>
                <table className="table">
                    <thead>
                        <tr>
                            <td>Id</td>
                            <td>Description</td>
                            <td>Done</td>
                            <td>Target Date</td>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            todos.map((todo) => (
                                <tr key={todo.id}>
                                    <td>{todo.id}</td>
                                    <td>{todo.description}</td>
                                    <td>{todo.done ? 'Yes' : 'No'}</td>
                                    <td>{todo.targetDate.toDateString()}</td>
                                </tr>
                            )) 
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

const HeaderComponent: FC = () => {
    return (
        <header className="border-bottom border-light border-5 mb-5 p-2">
            <div className="container">
                <div className="row">
                    <nav className="navbar navbar-expand-lg">
                        <a className="navbar-brand ms-2 fs-2 fw-bold text-black" href="https://www.naver.com">in28minutes</a>
                        <div className="collapse navbar-collapse">
                            <ul className="navbar-nav">
                                <li className="nav-item fs-5"><Link className="nav-link" to="/welcome/junes">Home</Link></li>
                                <li className="nav-item fs-5"><Link className="nav-link" to="/todos">Todos</Link></li>
                            </ul>
                        </div>
                        <ul className="navbar-nav">
                            <li className="nav-item fs-5"><Link className="nav-link" to="/login">Login</Link></li>
                            <li className="nav-item fs-5"><Link className="nav-link" to="/logout">Logout</Link></li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>

    )
}


const FooterComponent: FC = () => {
    return (
        <footer className="footer">
            <div className='container'>
                <h2>Footer</h2>
            </div>
        </footer>
    )
}

const LogoutComponent: FC = () => {
    return (
        <div className="LogoutComponent">
            <div className='container'>
                <h2>Your are logged out!</h2>
                <div>
                    Thank you for using our App. Please come back again. <Link to="/login">Click here </Link> to login again.
                </div>
            </div>
        </div>
    )
}