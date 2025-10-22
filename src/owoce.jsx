import React, {useState} from "react";
import 'bootstrap/dist/css/bootstrap.css';
import './owoce.css'


const Owocki = [{id:1,typ:"gruszka",odmiana:"pospolita",grafika:"Pospolita",opis:"Najczęściej występująca gruszka w Polsce", sztuk:21, cena:7.55},
    {id:2,typ:"gruszka",odmiana:"Radana",grafika:"Radana",opis:"odmiana uprawna (kultywar) gruszy należąca do grupy grusz zachodnich otrzymanych w Czechach", sztuk:12, cena:6.50},
    {id:3,typ:"gruszka",odmiana:"Concorde",grafika:"Concorde",opis:"Duże o kształcie butelkowatym, wydłużone. Zbliżone wyglądem do owoców Konferencji, lecz bardziej pękate", sztuk:11, cena:4.50},
    {id:4,typ:"jabłko",odmiana:"Antonówka",grafika:"Antonowka",opis:"Średniej wielkości, o zmiennym kształcie najczęściej kulistym lub nieco wydłużonym, niesymetryczne", sztuk:12, cena:4.50},
    {id:5,typ:"jabłko",odmiana:"Gala",grafika:"Gala",opis:"Średniej wielkości, o zmiennym kształcie najczęściej kulistym lub nieco wydłużonym, niesymetryczne", sztuk:8, cena:6.33},
    {id:6,typ:"jabłko",odmiana:"Jonagold",grafika:"Jonagold",opis:"Duże lub bardzo duże, stożkowato-kuliste, czasem nieregularne, przy kielichu lekko żebrowane", sztuk:21, cena:3.56},
    {id:7,typ:"jabłko",odmiana:"Ligol",grafika:"Ligol",opis:"Duże lub bardzo duże kształtu kulisto-stożkowatego", sztuk:11, cena:4.32},
    {id:8,typ:"śliwka",odmiana:"Domowa",grafika:"Domowa",opis:"odmiany o pestkach łatwo odchodzących od miąższu owocu", sztuk:21, cena:7.49},
    {id:9,typ:"śliwka",odmiana:"Kalifornijska",grafika:"Kalifornijska",opis:"Granatowe, wydłużone, przy szypułce zwężone, czasem elipsoidalne lub jajowate, miąższ zwięzły, aromatyczny, winnosłodki, dobrze odchodzi od pestki", sztuk:13, cena:9.43}]





function Owoce(){

    const [id,setId] = useState(0)

    const [iloscSliwek,setIloscSliwek] = useState(0)
    const [iloscGruszek, setIloscGruszek] = useState(0)
    const [iloscJablek, setIloscJablek] = useState(0);


    const [sliwki,setSliwki] = useState("true")
    const [gruszki,setGruszki] = useState("true")
    const [jabkla,setJablka] = useState("true")

    function handleChecked() {
        var sliwki = document.getElementById("sliwki").checked
        var gruszki = document.getElementById("gruszki").checked
        var jablka = document.getElementById("jablka").checked

        setSliwki(sliwki)
        setGruszki(gruszki)
        setJablka(jablka)
    }

    function handleBuyGruszki()
    {
        console.log( "id"+id)
        if(id== 1 || id== 2 || id == 3)
        {
            setIloscGruszek(iloscGruszek+1)
        }




        console.log("gruszki:"+ iloscGruszek, "jabłka: " + iloscJablek, "sliwki: "+ iloscSliwek)

    }
    function handleBuyJabklka()
    {
        if(id== 4 || id== 5 || id == 6 || id ==7)
        {
            setIloscJablek(iloscJablek+1)
        }
    }

    function handleBuySliwki()
    {
        if(id== 8 || id== 9 )
        {
            setIloscSliwek(iloscSliwek+1)
        }
    }


   return (

       <div>



           <div className={"row"}>
               <div className={"col"}>
                sliwki   <input type={"checkbox"} id={"sliwki"} defaultChecked={true} onClick={handleChecked} />
               </div>
               <div className={"col"}>
                   gruszki   <input type={"checkbox"} id={"gruszki"} defaultChecked={true} onClick={handleChecked} />
               </div>
               <div className={"col"}>
                   jabkla   <input type={"checkbox"} id={"jablka"} defaultChecked={true} onClick={handleChecked}  />
               </div>

           </div>



            {sliwki && <div>
                {Owocki.map((item) =>
                        <div>
                            {item.typ == "śliwka" && <div className={"container"}>
                                <div className={"row"}>
                                    <div className={"col border w-50"}>
                                        <h1>{item.typ}</h1>
                                    </div>
                                </div>
                                <div className={"row"}>
                                    <div className={"col-auto  border zdjecie"}>
                                        <img  src={`${item.grafika}.jpg`}/>

                                    </div>
                                    <div className={"col border "}><h3>Opis: {item.opis} </h3>


                                    </div>
                                    <div className={"col border"}>
                                        <p>Odmiana: {item.odmiana}</p>
                                        <p>Ilosc: {item.sztuk}</p>
                                        <p>Cena: {item.cena}</p>

                                    </div>

                                    <div className={"col border"}>
                                        <button className={"w-50 h-auto" }   onClick={ () => {setId(8); console.log(id) ; handleBuySliwki()}}>Kup</button>
                                        {}
                                    </div>


                                </div>



                            </div> }


                        </div> )}
                </div>





            }


            {jabkla && <div>
                {Owocki.map((item) =>
                    <div>
                        {item.typ == "jabłko" && <div className={"container"}>
                            <div className={"row"}>
                                <div className={"col border w-50"}>
                                    <h1>{item.typ}</h1>
                                </div>
                            </div>
                            <div className={"row"}>
                                <div className={"col-auto  border zdjecie"}>
                                    <img  src={`${item.grafika}.jpg`}/>

                                </div>
                                <div className={"col border "}><h3>Opis: {item.opis} </h3>


                                </div>
                                <div className={"col border"}>
                                    <p>Odmiana: {item.odmiana}</p>
                                    <p>Ilosc: {item.sztuk}</p>
                                    <p>Cena: {item.cena}</p>

                                </div>
                                <div className={"col border"}>
                                    <p>Odmiana: {item.odmiana}</p>
                                    <p>Ilosc: {item.sztuk}</p>
                                    <p>Cena: {item.cena}</p>

                                </div>

                                <div className={"col border"}>
                                    <button className={"w-50 h-auto" }   onClick={ () => {setId(4); console.log(id) ; handleBuyJabklka()}}>Kup</button>
                                    {}
                                </div>


                            </div>



                        </div> }


                    </div> )}
            </div>





            }

            {gruszki && <div>
                {Owocki.map((item) =>
                    <div>
                        {item.typ == "gruszka" && <div className={"container"}>
                            <div className={"row"}>
                                <div className={"col border w-50"}>
                                    <h1>{item.typ}</h1>
                                </div>
                            </div>
                            <div className={"row"}>
                                <div className={"col-auto  border zdjecie"}>
                                    <img  src={`${item.grafika}.jpg`}/>

                                </div>
                                <div className={"col border "}><h3>Opis: {item.opis} </h3>


                                </div>
                                <div className={"col border"}>
                                    <p>Odmiana: {item.odmiana}</p>
                                    <p>Ilosc: {item.sztuk}</p>
                                    <p>Cena: {item.cena}</p>

                                </div>

                                <div className={"col border"}>
                                    <p>Odmiana: {item.odmiana}</p>
                                    <p>Ilosc: {item.sztuk}</p>
                                    <p>Cena: {item.cena}</p>

                                </div>

                                <div className={"col border"}>
                                    <button className={"w-50 h-auto" }   onClick={ () => {setId(1); console.log(id) ; handleBuyGruszki()}}>Kup</button>
                                    {}
                                </div>

                            </div>



                        </div> }


                    </div> )}
            </div>





            }

            <button onClick={() => console.log( "sliwki: " + iloscSliwek, "jablka: " + iloscJablek , "gruszki: "+ iloscGruszek )} >Pokaz Koszyk</button>
       </div>

   )
}
export default Owoce