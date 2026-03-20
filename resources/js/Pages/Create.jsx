import { useForm } from "@inertiajs/react";
export default function Create() {
    const {data, setData, post, errors, processing} = useForm({
        body: post.body,
    });
 
    function submit(e) {
        e.preventDefault();
        post("/posts");
    }

    return (
        <>
            <h1 className="title">Create a new Post</h1>
  
            <div className="w-1/2 mx-auto">
                <form onSubmit={submit}>
                    <textarea rows="10" value={data.body} onChange={e => setData('body', e.target.value)}
                        className="{errors.body ? 'border-red-500' : ''}"></textarea>
                    {errors.body && <div className="error">{errors.body}</div>}
                    <button className="primary-btn mt-4">Create Post</button>
                </form>
            </div>
        </>
    )
}