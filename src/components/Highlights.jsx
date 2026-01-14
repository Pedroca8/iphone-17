

function Highlights(){
    return(
        <section className="bg-black py-20 px-6 " id="">
            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold mb-4">Design revolucionario</h2>
                    <p className="text-xl text-gray-400">Lorem ipsum dolor sit amet, consectetur adipisicing eli.</p>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-16">
                    <div className="bg-gray-900 rounded-3xl p-5">
                        <img className=" w-full rounded-2xl mb-4" src="../../public/img/titanium-design.jpg" alt="design" />
                        <h3 className=" font-bold text-3xl mb-2 ">Titanio Premium</h3>
                        <p className=" text-gray-300">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Architecto nulla autem aut acc</p>
                    </div>

                    <div  className="bg-gray-900 rounded-3xl p-5">
                        <img className=" w-full rounded-2xl mb-4" src="../../public/img/ios-features.jpg" alt="ios" />
                        <h3 className=" font-bold text-3xl mb-2 " >IOS 26</h3>
                        <p className=" text-gray-300">Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur vel itaque quos.</p>
                    </div>
                </div>
               
                    <div className=" bg-gray-900 rounded-2xl p-5 mb-12">
                        <h3 className=" text-4xl font-bold mb-6 text-gradient">A18 PRO</h3>
                        <p className="text-gray-300 mb-6">Lorem ipsum dolor sit, amet consectetur adipisicing elit</p>
                        <img className="w-full rounded-2xl mb-4" src="../../public/img/chip-a18-pro.jpg" alt="a18" />

                        <ul className="space-y-3 text-gray-300">
                            <li className="">CPU 20% Mais rapido</li>
                            <li>CPU 25% Mais efiiente</li>
                            <li>Neural Engine com 16 nucleos</li>
                            <li>Ray tracing acelerado por hardware</li>
                        </ul>
                    </div>

                    <div className="text-center">
                        <h3 className="text-4xl font-bold mb-10" >Sistema de camera Pro avancado</h3>

                        <div className="grid grid-cols-3 gap-6">
                            <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 cursor-pointer transition-all duration-300 ">
                                <div className="text-4xl font-bold text-blue-600 mb-4">48MP</div>
                                <h4 className="text-xl font-semibold mb-2">Principal</h4>
                                <p className="text-gray-400">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt magni delectus.</p>
                            </div>
                            <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 cursor-pointer transition-all duration-300">
                                <div className="text-4xl font-bold text-orange-600 mb-4">12MP</div>
                                <h4 className="text-xl font-semibold mb-2">Ultra Wide</h4>
                                <p className="text-gray-400">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt magni delectus.</p>
                            </div>
                            <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 cursor-pointer transition-all duration-300">
                                <div className="text-4xl font-bold text-blue-600 mb-4">12MP</div>
                                <h4 className="text-xl font-semibold mb-2">Telefoto 5x</h4>
                                <p className="text-gray-400">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt magni delectus.</p>
                            </div>
                        </div>
                        
                    </div>
            </div>
        </section>
    )
}
export default Highlights;