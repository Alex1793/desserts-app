import style from './Deserts.module.css'
import dessertsData from '../../data.json';

import addImg from '../../public/assets/images/icon-add-to-cart.svg'

export function Desserts () {

    const dessertsGoods = dessertsData.map((dessert, i) => {

        return (
            <div key={i} className={style.desserts__item}>
                <img className={style.desserts__item_img} src={dessert.image.desktop} alt="dessert" />
                <button className={style.desserts__item_btn}>
                    <img src={addImg} alt="" />
                    Add to Cart
                </button>
                <div className={style.desserts__wrapper_item}>
                    <div className={style.desserts__item_category}>{dessert.category}</div> 
                    <div className={style.desserts__item_name}>{dessert.name}</div>
                    <div className={style.desserts__item_price}>${dessert.price.toFixed(2)}</div>
                </div>
            </div>
        )
    })

    return (
        <div className={style.desserts__warpper}>
            <h1>Desserts</h1>
            <div className={style.desserts__warpper_items}>
                {dessertsGoods}
            </div>
        </div>
    )
}