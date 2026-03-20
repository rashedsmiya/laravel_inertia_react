import { Link, usePage } from '@inertiajs/react';
import { useRoute } from '../../../vendor/tightenco/ziggy';

// Use the global route() function from Ziggy
const route = window.route;

export default function Home({posts}) {

    const route = useRoute();

    const { flash } = usePage().props;

    const [flashMsg, setFlashMsg] = useState(flash.message);

    setTimeout(() => {
        setFlashMsg(null);
    }, timeout);


    return (

        <>

         <h1 className="title"> Hello </h1>

            <div>
                {
                    posts.data.map(post => (
                        <div key={post.id} className='p-4 border-b'>
                            <div className='text-sm text-slate-600'>
                                <span>Posted on: </span>
                                <span>{new Date(post.created_at) .toDateString()}</span>
                            </div>
                            <p className='font-medium'>{post.body}</p>
                            
                            <Link href={route('posts.show', post)} 
                            className="text-link">
                                Read More...
                            </Link>
                        </div>
                    ))
                }
            </div>

            <div className='py-12 px-4'>
                {posts.links.map(link => (
                    link.url ? (
                        <Link 
                            key={link.label} 
                            href={link.url}
                            className={`p-1 mx-1 ${link.active ? 'bg-blue-600 text-white' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ) : (
                        <span
                            key={link.label}
                            className={`p-1 mx-1 ${link.active ? 'bg-blue-600 text-white' : ''}`}
                        >
                            {link.label}
                        </span>
                    )
                ))}
            </div>
        </>
    )
}