import { Children } from "react";

import { Link } from "@inertiajs/react";
export default function Layout({Children}) {
    return (

        <>
            <header>
                <nav>
                    <Link className="nav-link" href="/">Home</Link>
                    <Link className="nav-link" href="/posts/create">Create </Link>
                </nav>
            </header>

            <main>
                {Children}
            </main>
        </>

    )

}


