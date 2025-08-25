import {DivComponent} from "../../common/div.js";
import './card.css';

export class Card extends DivComponent {
    constructor(appState, card) {
        super();
        this.appState = appState;
        this.card = card;
    }

    addToFavorites() {
        console.log('Добавление');
        this.appState.favorites.push(this.card);
    }

    deleteFromFavorites() {
        console.log('Удаление');
        this.appState.favorites = this.appState.favorites.filter(b => b.key !== this.card.key);
    }


    render() {
        this.el.classList.add('card');
        const existInFavorites = this.appState.favorites.find(b => b.key === this.card.key);

        this.el.innerHTML = `
			<div class="card__image">
				<img src="https://covers.openlibrary.org/b/olid/${this.card.cover_edition_key}-M.jpg" alt="Обложка" />
			</div>
			<div class="card__info">
				<div class="card__tag">
					${this.card.subject ? this.cardState.subject[0] : 'Не задано'}
				</div>
				<div class="card__name">
					${this.card.title}
				</div>
				<div class="card__author">
					${this.card.author_name ? this.card.author_name[0] : 'Не задано'}
				</div>
				<div class="card__footer">
					<button class="button__add ${existInFavorites ? 'button__active' : ''}">
						${existInFavorites
            ? '<img src="/static/favorites.svg"  alt=""/>'
            : '<img src="/static/favorites-white.svg"  alt=""/>'
        }
					</button>
				</div>
			</div>
		`;

        if (existInFavorites) {
            this.el.querySelector('button').addEventListener('click', this.deleteFromFavorites.bind(this));
        } else {
            this.el.querySelector('button').addEventListener('click', this.addToFavorites.bind(this));
        }

        return this.el;

    }
}