import {AbstractView} from '../../common/view.js';
import onChange from 'on-change';
import {Header} from '../../components/header/header.js';
import {Search} from "../../components/search/search.js";
import {CardList} from "../../components/card-list/card-list.js";

export class MainView extends AbstractView {
    // Локальный стейт для вьюхи
    state = {
        list: [],
        loading: false,
        searchQuery: '',
        offset: 0,
    };

    constructor(appState) {
        super();
        // В момент new Main мы отдали appState
        this.appState = appState;
        // Слушаем изменения в глобальном стейте и дергаем событие (обязательно используем bind(this)
        this.appState = onChange(this.appState, this.appStateHook.bind(this));
        // Слушаем изменения в локальном стейте и дергаем событие (обязательно используем bind(this)
        this.state = onChange(this.state, this.stateHook.bind(this));
        this.setTitle('Поиск книг');
    }

    appStateHook(path) {
        if (path === 'favorites') {
            this.render();
        }
    }

    // Внутри запроса, лучше не делать try catch
    async loadList(q, offset) {
        const res = await fetch(`https://openlibrary.org/search.json?q=${q}&offset=${offset}`);
        if (!res.ok) {
            throw new Error(`Ошибка получения данных: ${res.status} ${res.statusText}`);
        }
        return res.json();
    }

    // Важно, path это строка содержащая название измененного значения в стейте. В данном случае изменился searchQuery
    async stateHook(path) {
        if (path === 'searchQuery') {
            try {
                this.state.loading = true;
                console.log('starting...');
                const data = await this.loadList(this.state.searchQuery, this.state.offset);
                this.state.list = data.docs;
                this.state.loading = false;
                console.log(this.state.list);
            } catch (e) {
                throw new Error(e.message)
            } finally {
                this.state.loading = false;
                console.log('end');
            }
        }


        if (path === 'list' || path === 'loading') {
            this.render();
        }
    }

    render() {
        const main = document.createElement('main');
        main.append(new Search(this.state).render());
        main.append(new CardList(this.appState, this.state).render());
        this.app.innerHTML = '';
        this.app.appendChild(main);
        this.renderHeader();
    }

    renderHeader() {
        const header = new Header(this.appState).render();
        this.app.prepend(header);
    }
}
