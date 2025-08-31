import { Suspense, useState } from "react";
import Signup from "./pages/Authentication/Signup";
import { AuthProvider } from "./contexts/AuthContext";
import EmailVerified from "./pages/EmailVerified";


import { BlogContext } from "./contexts/Blog";
import {
  createBrowserRouter,
  createRoutesFromElements,
  redirect,

  Route,
  
  RouterProvider,
 
} from "react-router-dom";


import Protected from "./contexts/Protected";
import Home from "./pages/Home";
import Login from "./pages/Authentication/Login";
import Layout from "./components/Layout";
import About from "./pages/About";
import CreatePost from "./pages/CreatePost";
import BlogDetail from "./pages/BlogDetail";
import Error from "./components/Error";

const getCleanSupabaseError = (error) => {
  if (error.code && error.code.startsWith("auth/")) {
    const readableErrorMessages = error.code
      .replace("auth/", "")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
    return readableErrorMessages;
  }
  return "An unexpected error occurred. Please try again later.";
};
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";
import Search from "./pages/Search";
import { supabase } from "./configs/supabase";
import Categories from "./pages/Categories/Categories";
import CategoriesIndex from "./pages/Categories/CategoriesIndex";
import CategoriesType from "./pages/Categories/CategoriesType";
import imageCompression from "browser-image-compression";
import { Loading } from "./components/Loading";

const getRedirectUrl = () => { 
  const vercelUrl = import.meta.env.VITE_VERCEL_URL;
  
  let url = vercelUrl ?? 'http://localhost:5173'
  url = url.startsWith('http') ? url : `https://${url}`
  url = url.endsWith('/') ? url : `${url}/`

  return `${url}?message=Your account has been successfully created`
}
const date = new Date()
    



const router = createBrowserRouter(

  createRoutesFromElements(
    <Route element={<Suspense fallback={<Loading/>}>
      <Layout/>
    </Suspense>}  >
      
      <Route index errorElement={<Error />}  hydrateFallbackElement={<Loading />} >
          <Route path="/" element={<Home />} loader={async() => {
        const { data:blogs, error } = await supabase.from('blog_posts').select('*')
        if (error) {
          return ({error: error.message})
        }
        return({blogs})
      }}
      
      />
      <Route path="about" element={<About />} />
      <Route path="create" element={<Protected><CreatePost/></Protected>} action={async({request}) => {
        const formData = await request.formData()
        const title = formData.get('title')
        const category = formData.get('categories')
        const description = formData.get('message')
        const file = formData.get('file')

       
      

        let filePath = null

        if (file && file.size > 0) {
          const storeFile = await imageCompression(file, {
            maxSizeMB: 1
          })
          const fileName = `${Date.now()}-${file.name}`;
          const { error } = await supabase.storage.from("blog_post_images").upload(fileName, storeFile)
          

          if (error) {
            return { error: error.message };
          }

          const { data } = supabase.storage.from("blog_post_images").getPublicUrl(fileName);

          filePath = data.publicUrl;

        
        }
        const {data: userData} = await supabase.auth.getUser()

      
        const { error } = await supabase.from('blog_posts').insert({
          title, category, description, image_url:filePath, author:userData.user.user_metadata.full_name
        })

        if (error) {
        return ({ error: error.message })
       
        }
        return redirect('/?message=Your post has been successfully created others can now see your post')
      }} />
      <Route path="contact" element={
        <Protected>
          <Contact/>
        </Protected>
      } errorElement={<Error />} action={async({request}) =>{
        const formData = await request.formData();
        const subject = formData.get('subject')
        const name = formData.get('name')
        const email = formData.get('email')
        const message = formData.get('message')
        const file = formData.get('file')
      

        let filePath = null

        if (file && file.size > 0) {
          const storeFile = await imageCompression(file, {
            maxSizeMB: 1
          })
          const fileName = `${Date.now()}-${file.name}`;
          const { error } = await supabase.storage.from("contactImages").upload(fileName, storeFile)
          

          if (error) {
            return { error: error.message };
          }

          const { data } = supabase.storage.from("contact-images").getPublicUrl(fileName);

          filePath = data.publicUrl;

          console.log(filePath);
        }
        const { data, error } = await supabase.from('contact').insert({
          subject,
          name,
          email,
          message,
          image_url: filePath
        })

        if (error) {
          return {error: error.message}
        }
        return redirect("/?message=your message has been snt successfully and will be look into soon ")


        

        


        

        
        
        


      }}/>
      <Route path=":id" element={
        <BlogDetail/>
     }
        loader={async ({ params }) => {
          const { data, error } = await supabase.from('blog_posts').select("*").eq('id', `${params.id}`).single()
          const { data: blogs } = await supabase.from('blog_posts').select('*').order('created_at', {ascending:false}).limit(5)
          if (error) {
            return ({error: error.message})
          }
          return { blog: data, blogs}
        }}

       
      />
      <Route path="verify" element={<EmailVerified/>}/>
      <Route
        path="/signup"
        element={<Signup />}
        action={async ({ request }) => {
          const formData = await request.formData();
          const fullName = formData.get("fullName");
          const email = formData.get("email");
          const password = formData.get("password");
          const confirmPassword = formData.get("confirmPassword");

          if (password !== confirmPassword) {
            return { error: "Your password is not matching" };
          }
      

          try {
            const { data,error } = await supabase.auth.signUp({
              email,
              password,
              options: {
                data: {
                  full_name: fullName,
                },
                emailRedirectTo: getRedirectUrl()
              }
            });

          

            if (error) {
              return ({error: error.message})
            }
            
            return redirect(`/verify`)
            
          } catch (err) {
            return { error : err.message };
            // Handle login error (e.g., show an error message)
          }
        }}
      />
      <Route path="search" element={<Search />} loader={async({ param, request }) => {
        const url = new URL(request.url)
        const q = url.searchParams.get('q')

        const { data, error } = await supabase.from('blog_posts').select('*').ilike('title', `%${q}%`)
        
        if (error) {
          return {error: error.message}
        }


        return {blogs: data}
      }} />

      <Route
        path="/login"
        element={<Login />}
        action={async ({ request }) => {
          const formData = await request.formData();
          const email = formData.get('email')
          const password = formData.get('password')
          try {
            const {data , error } = await supabase.auth.signInWithPassword(
              {
                email,
                password
              }
            );
            
             
            if (error) {
              return ({error: error.message})
            }
            
           return redirect('/')
            
            // Implement login logic using Firebase Auth
          
          } catch (err) {
           return { error: err.message };
         
            // Handle login error (e.g., show an error message)
          }
        }}
      />
      <Route path="categories" element={<Categories />}>
        <Route index element={<CategoriesIndex />} loader={
          async () => {
            const { data: blogs, error } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: true })
            
            if (error) {
              return ({error: error.message})
            }
            return {blogs}
          }
        }
          
        />
        <Route path=":category" loader={
          async({params}) => {
            const category = params.category
            const {data: blogs, error} = await supabase.from('blog_posts').select('*').eq('category', `${category}`).order('created_at', { ascending: true })
             
            if (error) {
              return ({error: error.message})
            }
            
           return{ blogs }
          }
        } element={
          <CategoriesType/>
       }
   
        />
      </Route>
      <Route path="*" element={<NotFound />} />
      </Route>
      
    </Route>,

    
  ),
);
function App() {

  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "How to become productive at home",
     category: "productivity",
      date: new Date(),
      description:
        "tips fot setting up a comfortable drelancee in productiveworkspace at home.i just want to see if the text will hold straight and tell me how i can do that , so well that nobody will know that much",
      image_url:
        "https://images.unsplash.com/photo-1483058712412-4245e9b90334?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      category: "tech",
      title: "Creating an Ergonomic Home Office",
     description:
        "Tips for setting up a confortable and productive workspace at home",

      date: new Date(),
      image_url:
        "https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1506&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
     category: "tech",
      title: "Creating an Ergonomic Home Office",
     description:
        "Tips for setting up a confortable and productive workspace at home",

      date: new Date(),
      image_url:
        "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1640&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 4,
     category: "tech",
      title: "Creating an Ergonomic Home Office",
     description:
        "Tips for setting up a confortable and productive workspace at home",

      date: new Date(),
      image_url:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ]);
  const scroll = (direction, scrollRef, scrollAmount) => {
    const el = scrollRef.current;

    if (!el) return;

    const scroll = scrollAmount || 200; // Default scroll amount if not provided
    el.scrollBy({
      left: direction === "left" ? -scroll : scroll,
      behaviour: "smooth",
    });
  };
    
  return (
       
    <div className="">
      <BlogContext.Provider value={{ blogs, setBlogs, scroll }}>
        <AuthProvider>
          <RouterProvider router={router} fallbackElement={<p>Loading...</p>} />
        </AuthProvider>
      </BlogContext.Provider>
    </div>
  );
}

export default App;
