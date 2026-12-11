import './styles.css'
import {Link, NavLink} from 'react-router-dom'

export default function Footer(){
    return (
        <header>
            <Link to='/'>Gestão Senai</Link>
            <nav>
                <NavLink to='/Cadastrar'></NavLink>
            <NavLink to='/Clinte'></NavLink>
            </nav>
        </header>
    )
}