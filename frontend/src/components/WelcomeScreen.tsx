import logo from "../assets/logo.png";



function WelcomeScreen() {


    return (


        <div

            className="
            flex
            flex-1
            flex-col
            items-center
            justify-center
            px-6
            text-center
            "

        >




            {/* Logo */}


            <div

                className="
                w-24
                h-24
                sm:w-28
                sm:h-28
                mb-6
                "

            >


                <img

                    src={logo}

                    alt="Medha AI"

                    className="
                    w-full
                    h-full
                    object-contain
                    "

                />


            </div>







            {/* Title */}



            <h1

                className="
                text-3xl
                sm:text-4xl
                font-bold
                mb-3
                "

            >

                Welcome to Medha AI


            </h1>








            {/* Description */}



            <p

                className="
                max-w-xl
                opacity-70
                text-sm
                sm:text-base
                leading-relaxed
                "

            >

                Your intelligent AI companion for
                learning, creativity, coding,
                and problem solving.

            </p>








            {/* Suggestions */}



            <div

                className="
                mt-8
                grid
                grid-cols-1
                sm:grid-cols-2
                gap-3
                max-w-lg
                w-full
                "

            >





                <SuggestionCard

                    text="Explain machine learning"

                />



                <SuggestionCard

                    text="Help me debug code"

                />



                <SuggestionCard

                    text="Create business ideas"

                />



                <SuggestionCard

                    text="Explain any topic"

                />




            </div>





        </div>


    );


}






function SuggestionCard({

    text

}: {

    text:string

}) {


    return (


        <div

            className="
            rounded-xl
            px-4
            py-3
            bg-[rgb(var(--card-color))]
            text-sm
            cursor-default
            hover:opacity-80
            transition
            "

        >

            {text}


        </div>


    );

}





export default WelcomeScreen;