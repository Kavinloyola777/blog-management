import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
    const [blogs, setBlogs] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [publish_date, setPublishDate] = useState('');
    const [image, setImage] = useState(null);

    function getBlogs() {
        axios.get('http://localhost:5000/api/blogs')
            .then(res => setBlogs(res.data))
            .catch(err => console.log(err));
    }
    useEffect(() => {
        getBlogs();
    }, []);

    
   async function addBlog(e) {
       e.preventDefault();
       let imageName = '';
       try {
           if (image) {
               const formData = new FormData();
               formData.append('image', image);
               const result = await axios.post(
                   'http://localhost:5000/api/blogs/upload',formData);
               imageName = result.data.image;
           }
           await axios.post('http://localhost:5000/api/blogs', {
               title,
               description,
               image: imageName,
               publish_date
           });
           getBlogs();
       } catch (err) {
           console.log(err);
       }
   }
    
   function editBlog(blog) {
       const title = prompt('Enter new title', blog.title);
       const description = prompt('Enter new description', blog.description);
       axios.put(`http://localhost:5000/api/blogs/${blog.id}`, {
           title,
           description,
           image: blog.image || '',
           publish_date: blog.publish_date?.split('T')[0]
       })
       .then(() => getBlogs())
       .catch(err => console.log(err));
   }

    
    function deleteBlog(id) {
    axios.delete(`http://localhost:5000/api/blogs/${id}`)
        .then(() => getBlogs())
        .catch(err => console.log(err));
    }

    return (
        <div className="app">
            <h1>Blog Management</h1>
            <h2>Add Blog</h2>
            <form className="blog-form" onSubmit={addBlog}>
                <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)}/>

                <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)}/>

                <input type="date"value={publish_date} onChange={e => setPublishDate(e.target.value)}/>
                
                <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])}/>

                <button type="submit">Add Blog</button>
            </form>

            <h2>All Blogs</h2>
            {blogs.map(blog => (
                <div className="blog-card" key={blog.id}>
                    <h3>{blog.title}</h3>
                    <p>{blog.description}</p>
                    <p>{blog.publish_date?.split('T')[0]}</p>
                    <button onClick={() => editBlog(blog)}>Edit</button>
                    <button onClick={() => deleteBlog(blog.id)}>Delete</button>
                    {blog.image && (
                      <img  className="blog-image" src={`http://localhost:5000/uploads/${blog.image}`} width="150" alt={blog.title}/>
                    )}
                </div>
            ))}
        </div>
    );
}

export default App;

