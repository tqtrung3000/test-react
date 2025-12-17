export default function Header() {
    return (
        <header className="header">
            <h1>app test</h1>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/about">About</a></li>
                    <li><a href="/contact">Contact</a></li>
                </ul>
            </nav>
        </header>
    );
}

function hidden() {
    return 1
}

export function open() {
    return 2;
}