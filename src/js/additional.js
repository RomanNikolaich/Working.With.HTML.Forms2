export default class Additional {

    static windowToAddCorrect(classForm) {
        const form = document.createElement('form');
        const addWindowFon = document.createElement('div');
        const addWindow = document.createElement('div');
        addWindowFon.classList.add('add-window-fon');
        addWindow.classList.add('add-window');
        addWindowFon.append(addWindow);

        form.classList.add(classForm);
        form.noValidate = true;

        const btnSave = document.createElement('button');
        const btnCancel = document.createElement('button');
        btnSave.classList.add('btn', 'btn__save');
        btnCancel.classList.add('btn', 'btn__cancel');
        btnSave.type = 'submit';
        btnCancel.type = 'button';
        btnSave.textContent = 'Сохранить';
        btnCancel.textContent = 'Отмена';

        const label1 = document.createElement('label');
        const label2 = document.createElement('label');
        label1.classList.add('line');
        label2.classList.add('line');

        const title1 = document.createElement('div');
        const title2 = document.createElement('div');
        title1.classList.add('add-window__title');
        title2.classList.add('add-window__title');
        title1.textContent = 'Название';
        title2.textContent = 'Стоимость';

        const input1 = document.createElement('input');
        const input2 = document.createElement('input');
        input1.required = true;
        input2.required = true;
        input1.classList.add('input-name');
        input1.name= 'name';
        input2.name= 'price';
        input2.classList.add('input-price');
        input2.pattern = "\\d+(\\.\\d+)?";

        label1.append(title1, input1);
        label2.append(title2, input2);
        form.append(label1, label2, btnSave, btnCancel);
        addWindow.append(form);

        return addWindowFon
    }

    static deletedGoods() {
        const deleteFon = document.createElement('div');
        const deleteWindow = document.createElement('div');
        const btnDelete = document.createElement('div');
        const btnCancel = document.createElement('div');

        btnDelete.classList.add('btn', 'del-goods');
        btnDelete.textContent = 'Удалить';
        btnDelete.style.margin = '20px 0 0 0';
        btnCancel.classList.add('btn', 'cancel-goods');
        btnCancel.textContent = 'Отменить';
        btnCancel.style.margin = '20px 0 0 0';

        deleteFon.classList.add('del-window-fon');
        deleteWindow.classList.add('del-window', 'title');
        deleteWindow.textContent = 'Вы точно хотите удалить товар?';
        deleteWindow.append(btnDelete, btnCancel);
        deleteFon.append(deleteWindow);
        
        return deleteFon;
    };

    static srtingGoods(strClass, name, price, div) {
        const str = document.createElement('div');
        const strName = document.createElement('div');
        const strPrice = document.createElement('div');
        str.classList.add('header__goods', strClass);
        strName.classList.add('title', 'title__goods', 'name');
        strPrice.classList.add('title', 'title__goods', 'price');
        strName.textContent = name;
        strPrice.textContent = price;
        str.append(strName, strPrice, div);

        return str;
    };

    static srtingGoodsAction(action) {
        const strAction = document.createElement('div');
        strAction.classList.add('title', 'title__goods');
        strAction.textContent = action;

        return strAction;
    };

    static errorNoValue(form) {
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

        return hasErrors;
    };

};

export const errors = {
    name: {
        valueMissing: 'Необходимо заполнить название товара',
    },
    price: {
        valueMissing: 'Необходимо заполнить стоимость товара',
        patternMismatch: 'Стоимость товара должна состоять только из цифр и одной точки',
    }
};
