import { Trash2 } from "lucide-react";
import logo from "../assets/logo.png";

import ThemeToggle from "./ThemeToggle";
import { useTheme } from "../hooks/useTheme";



interface HeaderProps {

    onClearChat: () => void;

}




function Header({

    onClearChat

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







            {/* Brand Section */}



            <div

                className="
                flex
                items-center
                gap-3
                "

            >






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








                {/* Brand Name */}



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
                sm:gap-3
                "

            >







                {/* Clear Chat */}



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
                    font-medium
                    hover:opacity-80
                    transition
                    "

                >



                    <Trash2

                        size={18}

                        strokeWidth={2}

                    />





                    <span

                        className="
                        hidden
                        sm:block
                        "

                    >

                        Clear


                    </span>




                </button>









                {/* Theme Toggle */}



                <ThemeToggle


                    theme={theme}


                    onToggle={toggleTheme}


                />








            </div>





        </header>


    );

}




export default Header;