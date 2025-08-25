import {DivComponent} from '../../common/div.js';
import {Card} from '../card/card.js';
import './card-list.css';

export class CardList extends DivComponent {
    constructor(appState, parentState) {
        super();
        this.appState = appState;
        this.parentState = parentState;
    }

    render() {
        if (this.parentState.loading) {
            this.el.innerHTML = `<div class="card-list__loader">Загрузка...</div>`
            return this.el;
        }

        this.el.classList.add('card-list');
        this.el.innerHTML = `<h1>Найдено книг - ${this.parentState.list.length}</h1>`
        const cardListItems = document.createElement('div');
        cardListItems.classList.add('card-list__items');

        for (const card of this.parentState.list) {
            cardListItems.append(new Card(this.appState, card).render());
        }

        this.el.appendChild(cardListItems);

        return this.el;
    }
}