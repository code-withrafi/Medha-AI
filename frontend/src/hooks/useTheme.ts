import { useEffect, useState } from "react";


type Theme = "light" | "dark";



const THEME_KEY = "medha_theme";



export function useTheme() {


    const [theme, setTheme] = useState<Theme>(() => {


        const savedTheme = localStorage.getItem(
            THEME_KEY
        ) as Theme | null;



        return savedTheme || "light";


    });





    useEffect(() => {


        const root = document.documentElement;



        if(theme === "dark"){


            root.classList.add("dark");


        }

        else{


            root.classList.remove("dark");


        }



        localStorage.setItem(

            THEME_KEY,

            theme

        );


    },[theme]);







    function toggleTheme(){


        setTheme((previous)=>

            previous === "light"

            ?

            "dark"

            :

            "light"

        );


    }







    return {


        theme,

        toggleTheme,


    };


}