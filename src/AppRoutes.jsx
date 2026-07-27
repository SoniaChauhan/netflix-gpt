import { Route, Routes, BrowserRouter } from 'react-router-dom';
import Browse from './components/Browse';
import Login from './components/Login';
import Body from './components/Body';

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='' element={<Body />} />
                <Route path='/browse' element={<Browse />} />
                <Route path='/login' element={<Login />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes