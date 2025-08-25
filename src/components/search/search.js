import './search.css';
import {DivComponent} from "../../common/div.js";

export class Search extends DivComponent {
    constructor(state) {
        super();
        this.state = state;
    }

    search() {
        const value = this.el.querySelector('.search__input').value;
        this.state.searchQuery = value;
    }

    render() {
        this.el.classList.add('search');
        this.el.innerHTML = `
             <div class="search__wrapper">
                <input
                    type="text"
                    placeholder="Найти книгу или автора...."
                    class="search__input"
                    value="${this.state.searchQuery ? this.state.searchQuery : ''}"
                />
                <img src="/static/search.svg" alt="Иконка поиска" />
            </div>
            <button aria-label="Искать"><img src="/static/search-white.svg" alt="Иконка поиска" /></button>
        `;

        this.el.querySelector('button').addEventListener('click', () => this.search(this));
        this.el.querySelector('.search__input').addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                this.search();
            }
        });

        return this.el;
    }
}