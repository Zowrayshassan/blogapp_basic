import React, { Suspense } from 'react' 
import Nav from '@/components/navbar';
import Posts from '@/components/Posts';



async function Page() {

  return (
    <div>
      <Nav></Nav>
      <main className='mx-auto p-4 m-3'>
        <h1 className='text-2xl font-bold text-center font-mono'>Welocme to Blog'z</h1>
        <p className='text-center p-2 text-gray-500'>A Clean, Functional Content and Updated Info.</p>

        <section className="mt-10 text-center">
            <Suspense fallback='loading Posts...'>
              <Posts />
            </Suspense>
        </section>
      </main>
    </div>  
  )
}

export default Page;
