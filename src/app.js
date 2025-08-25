import './global.css';
import {MainView} from './view/main/main.js';

class App {
    // Роутинги
    routes = [{path: '#home', view: MainView}];

    // Глобальный стейт (доступен для всех)
    appState = {
        favorites: []
    };

    constructor() {
        // Вешаем событие на смену хеша страницы и дергаем событие роутинга
        window.addEventListener('hashchange', () => this.route());
        this.route();
    }

    route() {
        if (this.currentView) {
            this.currentView.destroy();
        }

        // Находим в списке роутов совпадаения с введенным хешем и получаем его вьюху
        const view = this.routes.find(r => r.path === location.hash).view;

        // Ставим найденную вьюху по умолчанию и рендерим
        this.currentView = new view(this.appState);
        this.currentView.render();
    }
}

new App();
