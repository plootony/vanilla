export class AbstractView {
    constructor() {
        this.app = document.getElementById('root');
    }

    setTitle(title) {
        document.title = title;
    }

    render() {
        console.log('Abstract view render');
    }

    destroy() {
        console.log('Abstract view destroy');
    }
}
