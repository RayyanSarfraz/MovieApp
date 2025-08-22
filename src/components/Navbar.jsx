import { Link, useNavigate } from 'react-router-dom';
import icon from '../assets/icon.png';

export default function Navbar({ children }) {
    const navigate = useNavigate();

    return (
        <>
            <nav className="flex items-center justify-around bg-gray-700 text-white">
                <Link to='/' className='flex items-center'>
                    <img src={icon} alt="App Icon" className="w-20" />
                    <p>Movie App</p>
                </Link>

                <ul className="flex gap-2">
                    <li>
                        <button
                            onClick={() => navigate('/')}
                            className="hover:bg-gray-800 active:bg-gray-900 px-2 py-1 rounded-lg cursor-pointer"
                        >
                            Home
                        </button>
                    </li>
                    <li>
                        <button
                            onClick={() => navigate('/top-airing')}
                            className="hover:bg-gray-800 active:bg-gray-900 px-2 py-1 rounded-lg cursor-pointer"
                        >
                            Top Airing
                        </button>
                    </li>
                    <li>
                        <button
                            onClick={() => navigate('/top-movies')}
                            className="hover:bg-gray-800 active:bg-gray-900 px-2 py-1 rounded-lg cursor-pointer"
                        >
                            Top Movies
                        </button>
                    </li>
                </ul>
            </nav>

            {children}
        </>
    )
}
