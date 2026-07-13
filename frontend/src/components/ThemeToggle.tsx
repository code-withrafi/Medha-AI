import { Moon, Sun } from "lucide-react";



interface ThemeToggleProps {


    theme: "light" | "dark";


    onToggle: () => void;


}






function ThemeToggle({

    theme,

    onToggle


}: ThemeToggleProps) {



    return (



        <button


            onClick={onToggle}


            aria-label="Toggle dark mode"


            className="
            w-11
            h-11
            rounded-xl
            bg-[rgb(var(--card-color))]
            flex
            items-center
            justify-center
            hover:opacity-80
            transition
            duration-300
            "

        >






            {


                theme === "light"

                ?


                <Moon

                    size={22}

                    strokeWidth={2}

                    className="
                    transition-transform
                    duration-300
                    "

                />



                :



                <Sun

                    size={22}

                    strokeWidth={2}

                    className="
                    transition-transform
                    duration-300
                    "

                />


            }





        </button>



    );


}



export default ThemeToggle;