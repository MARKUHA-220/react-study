import './Header.css'
import logo from '/assets/icon.png'

function Header() {
    return (
        <header className="Header">
            <img src={logo} alt="Logo" className="Logo"/>
            <h1>GAMESHOP</h1>
            <button>Žaidimų parduotuvė</button>
            <button>LT/EUR</button>
        </header>
    )
}

export default Header
