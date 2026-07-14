import logo from "../assets/logo.png";



interface WelcomeScreenProps {

    onSuggestionClick: (message: string) => void;

}







function WelcomeScreen({

    onSuggestionClick

}: WelcomeScreenProps) {




    const suggestions = [


        {
            title: "Explain Machine Learning",
            icon: "🧠",
            prompt: "Explain machine learning in a simple way"
        },


        {
            title: "Debug My Code",
            icon: "💻",
            prompt: "Help me debug my code"
        },


        {
            title: "Generate Ideas",
            icon: "💡",
            prompt: "Give me creative business ideas"
        },


        {
            title: "Learn Something",
            icon: "📚",
            prompt: "Explain any topic step by step"
        }


    ];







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
            animate-fadeIn
            "

        >







            {/* Logo */}



            <div

                className="
                relative
                w-28
                h-28
                sm:w-32
                sm:h-32
                mb-6
                "

            >



                <div

                    className="
                    absolute
                    inset-0
                    rounded-full
                    bg-[rgb(var(--card-color))]
                    blur-xl
                    opacity-50
                    animate-pulse
                    "

                />





                <img

                    src={logo}

                    alt="Medha AI"

                    className="
                    relative
                    w-full
                    h-full
                    object-contain
                    drop-shadow-lg
                    "

                />



            </div>









            {/* Title */}



            <h1

                className="
                text-3xl
                sm:text-5xl
                font-bold
                tracking-tight
                mb-4
                "

            >

                Welcome to Medha Chat


            </h1>









            {/* Subtitle */}



            <p

                className="
                max-w-xl
                opacity-70
                text-sm
                sm:text-lg
                leading-relaxed
                "

            >

                Your AI companion for
                learning, creativity
                and problem solving.

            </p>









            {/* Suggestion Cards */}



            <div

                className="
                mt-10
                grid
                grid-cols-1
                sm:grid-cols-2
                gap-4
                max-w-2xl
                w-full
                "

            >



                {

                    suggestions.map((item)=>(



                        <button


                            key={item.title}



                            onClick={()=>

                                onSuggestionClick(
                                    item.prompt
                                )

                            }



                            className="
                            group
                            text-left
                            rounded-2xl
                            px-5
                            py-4
                            bg-[rgb(var(--card-color))]
                            transition
                            duration-300
                            hover:-translate-y-1
                            hover:shadow-lg
                            "

                        >



                            <div

                                className="
                                flex
                                items-center
                                gap-3
                                "

                            >



                                <span

                                    className="
                                    text-2xl
                                    "

                                >

                                    {item.icon}


                                </span>





                                <div>



                                    <h3

                                        className="
                                        font-semibold
                                        text-sm
                                        sm:text-base
                                        "

                                    >

                                        {item.title}


                                    </h3>





                                    <p

                                        className="
                                        text-xs
                                        opacity-60
                                        mt-1
                                        "

                                    >

                                        Try asking Medha


                                    </p>



                                </div>




                            </div>





                        </button>



                    ))

                }



            </div>







        </div>



    );


}







export default WelcomeScreen;