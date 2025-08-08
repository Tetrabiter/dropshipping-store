import { useState } from "react";
import { ShoppingCart } from 'lucide-react';
import { Search } from 'lucide-react';


const Header = () =>{

    // Состояния открытия и закрытия гамбургер меню
    const [isMenuOpen , setMenuOpen] = useState(false);
    
    // Функция включения выключения меню
    const toggleMenu = () =>{
        setMenuOpen(!isMenuOpen);
    }

    //
    const closeMenu = () =>{
        setMenuOpen(false);
    }

    return(
        <header className="flex text-white justify-between items-center mx-10 py-5 font-semibold">
            <div>
                <p>GEARUP</p>
            </div>
            
            <nav>
                <ul className="flex gap-4">
                    <li 
                        className="hover:underline decorator-white"
                    >
                        <a href="">Accessories</a>
                    </li>


                    <li 
                        className="hover:underline decorator-white"
                    >
                        <a href="">New Arrivals</a>
                    </li>


                    <li 
                        className="hover:underline decorator-white"
                    >
                        <a href="">Sale</a>
                    </li>
                </ul>
            </nav>

            <div className="flex gap-3">
                <button><Search /></button>
                <button><ShoppingCart /></button>
            </div>
        </header>
    )
}

export default Header;