import { useState , useEffect , useCallback } from 'react'
import "./App.css"

function App() {
  type advices = {
    advice: string,
    id: number
  }

    const [data , setData] = useState<advices>()

      const fetchAdive = async ()=> {
        try{

          const res = await fetch("https://api.adviceslip.com/advice");
          const result = await res.json()
          setData(result.slip);
         

        }
          catch(error) {
       
              console.error(`Fetching error: ${error}`);

          }
      }


      useEffect(()=> {
        fetchAdive();
      },[])

        useEffect(() => {
  if (data) {
    console.log(`result: ${data.advice}`);
  }
}, [data]);
      
//  Advice is cached for 2 seconds. Any repeat-request within 2 seconds will return the same piece of advice.
     const debounce = (fn: (...args: any[]) => void, delay: number) => {
  let timeoutId:number

  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

const debouncedFetchAdvice = useCallback(debounce( fetchAdive, 2100), []);



  return (
    <>
    <main>
        <div>
             <h1> Advice Slip</h1>

      <p key={data?.id}>{data?.advice}</p>

        <button onClick={debouncedFetchAdvice}>Random Advice</button>
        </div>
    </main>
    </>
  )
}

export default App
