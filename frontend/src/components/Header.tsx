import { Trash2, Menu } from "lucide-react";
import logo from "../assets/logo.png";

import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../hooks/useTheme";



interface HeaderProps {

    onClearChat: () => void;

    onMenuClick: () => void;

}





function Header({

    onClearChat,

    onMenuClick

}: HeaderProps) {



    const {

        theme,

        toggleTheme


    } = useTheme();





    return (



        <header

            className="
            w-full
            flex
            items-center
            justify-between
            px-4
            py-4
            sm:px-6
            lg:px-8
            "

        >









            {/* Left Section */}



            <div

                className="
                flex
                items-center
                gap-3
                "

            >







                {/* Mobile Menu */}



                <button


                    onClick={onMenuClick}


                    className="
                    md:hidden
                    w-10
                    h-10
                    rounded-xl
                    flex
                    items-center
                    justify-center
                    bg-[rgb(var(--card-color))]
                    hover:opacity-80
                    "

                >


                    <Menu size={22}/>


                </button>









                {/* Logo */}



                <div

                    className="
                    w-12
                    h-12
                    sm:w-14
                    sm:h-14
                    "

                >


                    <img


                        src={logo}


                        alt="Medha AI Logo"


                        className="
                        w-full
                        h-full
                        object-contain
                        "


                    />


                </div>









                {/* Title */}



                <div>


                    <h1

                        className="
                        text-xl
                        sm:text-2xl
                        font-bold
                        tracking-wide
                        "

                    >

                        Medha AI


                    </h1>





                    <p

                        className="
                        text-sm
                        opacity-70
                        "

                    >

                        Medha Chat


                    </p>



                </div>




            </div>









            {/* Controls */}



            <div

                className="
                flex
                items-center
                gap-2
                "

            >





                <button


                    onClick={onClearChat}


                    className="
                    flex
                    items-center
                    gap-2
                    px-3
                    py-2
                    rounded-xl
                    bg-[rgb(var(--card-color))]
                    text-sm
                    hover:opacity-80
                    "

                >


                    <Trash2 size={18}/>


                    <span

                        className="
                        hidden
                        sm:block
                        "

                    >

                        Clear


                    </span>


                </button>








                <ThemeToggle


                    theme={theme}


                    onToggle={toggleTheme}


                />





            </div>





        </header>



    );


}




export default Header;