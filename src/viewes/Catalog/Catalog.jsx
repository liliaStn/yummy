import './Catalog.css'
import candy1 from '../images/candy1.jpg'
import candy2 from '../images/candy2.jpg'
import candy3 from '../images/candy3.jpg'


export const Catalog = () => {
    return (
        <section className='catalog'>
            <div className='container'>
                <h2>мої улюбленні <span>солодощі</span></h2>
                <div className='item-container'>
                    <div className='item'>
                        <img src={candy1} alt=" candies" />
                        <h3>Червоний мак</h3>
                        <p>Пралене з додаванням карамельної крихти, пасти ядер горіхів фундука та мигдалюпокрите шоколадною глазурʼю</p>

                    </div>
                    <div className='item'>
                        <img src={candy2} alt=" candies" />
                        <h3>Сливки-ленивки</h3>
                        <p>Світлі вафельні листи, поєднані молочно-вершковою начинкою та покриті глазур’ю.</p>

                    </div>
                    <div className='item'>
                        <img src={candy3} alt=" candies" />
                        <h3>Ліщина</h3>
                        <p>Праліне з додаванням подрібненої та тертої ліщини та мигдалю, покрите шоколадною глазур’ю.</p>

                    </div>

                </div>

            </div>

        </section>
    )
}