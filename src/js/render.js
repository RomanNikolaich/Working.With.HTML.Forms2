import Additional, { errors } from './additional.js';

export default class RenderHTML {
  constructor(element) {
    this.element = element;
    this.goods = document.createElement('div');
    this.goods.classList.add('goods');
    this.element.append(this.goods);
    this.element.append(Additional.windowToAddCorrect('load-goods'));
  };

  init() {
    this.renderForm();
    this.addOneGoods();
  };

  getGoodsElem() {
    return document.querySelector('.goods');
  };

  renderForm() {
    const header = document.createElement('div');
    const headerTitle = document.createElement('span');
    const addBtn = document.createElement('span');
    const goodsContainer = document.createElement('div');

    header.classList.add('header');
    addBtn.classList.add('title', 'title-add');
    headerTitle.classList.add('title');
    headerTitle.textContent = 'Товары';
    addBtn.textContent = '+';
    const noGoods = document.createElement('div');
    noGoods.textContent = 'Здесь пока нет товаров';
    noGoods.classList.add('goods-container__title');

    goodsContainer.classList.add('goods-container');
    if (goodsContainer.children.length == 0) {
      noGoods.textContent = 'Здесь пока нет товаров' ;
    } else noGoods.textContent = 'Ваши товары:';
    const ter = Additional.srtingGoods('head', 'Название', 'Стоимость', Additional.srtingGoodsAction('Действие'));
  
    goodsContainer.append(ter);
    header.append(headerTitle, addBtn);
    this.getGoodsElem().append(header, noGoods, goodsContainer);
    this.addGoodsFon();

  };

  /*fff() {
    const goodsContainer = document.querySelector('.goods-container');

    if (goodsContainer.children.length == 0) {
      noGoods.textContent = 'Здесь пока нет товаров' ;
    } else noGoods.textContent = 'Ваши товары:';
  };*/

 /* editGoods() {
    const corrects = document.getElementsByClassName('correct');
    [...corrects].forEach(correct => {
      correct.addEventListener('click', () => {
        console.log(correct.parentElement.parentElement);
      })
    })
  };*/

  addGoodsFon() {
    const addBtn = document.querySelector('.title-add');
    const addWindowFon = document.querySelector('.add-window-fon');
    const inputName = document.querySelector('.input-name');
    const inputPrice = document.querySelector('.input-price');
    addBtn.addEventListener('click', () => {
      console.log('addBtn');
      addWindowFon.style.display = 'block';
      const btnCancel = document.querySelector('.btn__cancel');

      btnCancel.addEventListener('click', (e) => {
        console.log('btnCancel');
        addWindowFon.style.display = 'none';
        inputName.value = '';
        inputPrice.value = '';
        document.querySelectorAll('.error-no-value').forEach(el => el.remove());
        document.querySelectorAll('.no-valid').forEach(el => el.remove());
      });
    });
  };

  srtingGoodsAdd() {
    let strAction = document.createElement('div');
    strAction.classList.add('title', 'title__goods', 'str-action');

    const strActionCorrect = document.createElement('div');
    const strActionDel = document.createElement('div');
    strActionCorrect.textContent = '✎';
    strActionDel.textContent = 'X';
    strActionCorrect.classList.add('title', 'correct');
    strActionDel.classList.add('title', 'del');
    strAction.append(strActionCorrect, strActionDel);

    strActionCorrect.addEventListener('click', () => {
      this.element.append(Additional.windowToAddCorrect('correct-goods'));
      const form = document.querySelector('.correct-goods');
      const correctWindowFon = form.closest('.add-window-fon');
      console.log(correctWindowFon);
      const inputName = form.querySelector('.input-name');
      const inputPrice = form.querySelector('.input-price');
      correctWindowFon.style.display = 'block';
      console.log(strActionCorrect.parentElement.parentElement);
      let name = strActionCorrect.parentElement.parentElement.querySelector('.name');
      let price = strActionCorrect.parentElement.parentElement.querySelector('.price');
      inputName.value = name.textContent;
      inputPrice.value = price.textContent;

      inputName.addEventListener('input', () => {
        Additional.errorNoValue(form);
      });

      inputPrice.addEventListener('input', () => {
        Additional.errorNoValue(form);
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        document.querySelectorAll('.error-no-value').forEach(el => el.remove());
        
        let hasErrors = false;

        [...form.elements].forEach(el => {
          if (!el.name) return;

          for (let key in errors[el.name]) {
            if (el.validity[key]) {
              hasErrors = true;

              const errorDiv = document.createElement('div');
              errorDiv.classList.add('error-no-value');
              errorDiv.textContent = errors[el.name][key];

              el.parentElement.appendChild(errorDiv);

              break;
            }
          }
        });

        if (hasErrors) {
          return;
        }

        name.textContent = inputName.value.trim();
        price.textContent = inputPrice.value.trim();
        inputName.value = '';
        inputPrice.value = '';
        correctWindowFon.remove();
      });
    });
    strActionDel.addEventListener('click', (e) => {
      console.log(e.target.parentElement.parentElement);
      const goods = e.target.parentElement.parentElement;
      this.element.append(Additional.deletedGoods());
      const delWindowFon = document.querySelector('.del-window-fon');
      const btnDelete = delWindowFon.querySelector('.del-goods');
      const btnCancel = delWindowFon.querySelector('.cancel-goods');
      btnDelete.addEventListener('click', () => {
        goods.remove();
        delWindowFon.remove();

      });
      btnCancel.addEventListener('click', () => {
        delWindowFon.remove();
      });
    });

    return strAction;
  };

  addOneGoods() {
    const goodsContainer = document.querySelector('.goods-container');
    const addWindowFon = document.querySelector('.add-window-fon');
    const form = document.querySelector('.load-goods');
    const inputName = form.querySelector('.input-name');
    const inputPrice = form.querySelector('.input-price');
    const noGoods = document.querySelector('.goods-container__title');

    inputName.addEventListener('input', () => {
      Additional.errorNoValue(form)
    });

    inputPrice.addEventListener('input', () => {
      Additional.errorNoValue(form)
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (goodsContainer.children.length == 0) {
        noGoods.textContent = 'Здесь пока нет товаров' ;
      } else noGoods.textContent = 'Ваши товары:';
      console.log('submit');

      document.querySelectorAll('.error-no-value').forEach(el => el.remove());
      
      let hasErrors = false;

      [...form.elements].forEach(el => {
        if (!el.name) return;

        for (let key in errors[el.name]) {
          if (el.validity[key]) {
            hasErrors = true;

            const errorDiv = document.createElement('div');
            errorDiv.classList.add('error-no-value');
            errorDiv.textContent = errors[el.name][key];

            el.parentElement.appendChild(errorDiv);

            break;
          }
        }
      });

      if (hasErrors) {
        return;
      }
          
      let name = inputName.value.trim();
      let price = inputPrice.value.trim();
      goodsContainer.append(Additional.srtingGoods('srt-goods', name, price, this.srtingGoodsAdd()));
      inputName.value = '';
      inputPrice.value = '';
      addWindowFon.style.display = 'none';
    });
  };

};
