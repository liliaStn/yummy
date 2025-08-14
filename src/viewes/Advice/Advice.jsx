import './Advice.css'
import yummy2 from '../images/yummy2.jpg'

export const Advice = () => {
    return (
        <section className='advice'>
            <div className='container advice-content-wrapper'>
                <div className='advice-content'>
                    <h2>Порада - <span>від Yummy</span></h2>
                    <p>З'ївши чергову шоколадку, ви не просто набираєте трохи додаткових калорій, але покращуєте тим самим роботу мозку, настрій і стаєте трішки добрішим. Вирішивши поласувати шоколадкою, віддавайте перевагу саме чорному шоколаду з високим вмістом какао-бобів. У цьому вигляді шоколаду менше жиру і цукру, ніж в молочному шоколаді, але зате магнію, кальцію, заліза, білка, антиоксидантів і вітамінів предостатньо.</p>
                    <h3>Солодощі, які радить їсти Ямі</h3>
                    <ul>
                        <li>Чорний шоколад</li>
                        <li>Зефір</li>
                        <li>Пастила</li>
                        <li>Мармелад</li>
                        <li>Мед</li>
                        <li>Халва</li>
                        <li>Цукати</li>
                    </ul>

                </div>
                <div className='advice-image'>
                    <img src={yummy2} alt="yummy" />

                </div>
                

            </div>

        </section>
      
    )
}