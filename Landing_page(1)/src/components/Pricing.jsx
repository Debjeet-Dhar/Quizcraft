
const Pricing = () => {
  return (
    <section className='feature px-5 w-full lg:px-16 py-10 bg-blue-400/10'>
      <div className="bg-white text-black ">
       <div className="flex flex-col space-y-16 justify-center items-center h-auto p-16 lg:h-[80vh]">
       <div className="text-center">
          <h2 className="font-extrabold font-[font4] text-4xl">
            Simple,Transparent Pricing
          </h2>
          <p className="text-gray-600 mt-3">
            Lorem ipsum dolor sit, amet consectetur adipisicing.
          </p>
        </div>
        <div className="flex items-center justify-center flex-col space-y-8">
          <div className="pricing grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center ">
            {/* Box 1 */}
            <div className="box1 border-2 w-80 shadow-md rounded-xl transition hover:shadow-lg border-black">
              <div className="p-5">
                <h2 className="font-bold text-2xl">Starter</h2>
                <p className="text-gray-600">Perfect for trying things out</p>
                <div className="plan tracking-tight mt-4">
                  <h1 className="font-bold text-4xl">
                    $0 <span className="font-normal text-xl text-gray-600">/month</span>
                  </h1>
                </div>
                <button className="bg-gray-200 text-black w-full rounded-md font-semibold py-2.5 mt-6">
                  Get started
                </button>
                <hr className="mt-6" />
                <div className="profi flex flex-col items-start mt-4 space-y-2">
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                </div>
              </div>
            </div>

            {/* Box 2 */}
            <div className="box1 border-2 w-80 shadow-md rounded-xl transition hover:shadow-lg border-black">
              <div className="p-5">
                <h2 className="font-bold text-2xl">Pro</h2>
                <p className="text-gray-600">For growing projects</p>
                <div className="plan tracking-tight mt-4">
                  <h1 className="font-bold text-4xl">
                    $19 <span className="font-normal text-xl text-gray-600">/month</span>
                  </h1>
                </div>
                <button className="bg-gray-200 text-black w-full rounded-md font-semibold py-2.5 mt-6">
                  Get started
                </button>
                <hr className="mt-6" />
                <div className="profi flex flex-col items-start mt-4 space-y-2">
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                </div>
              </div>
            </div>

            {/* Box 3 */}
            <div className="box1 border-2 w-80 shadow-md rounded-xl transition hover:shadow-lg border-black">
              <div className="p-5">
                <h2 className="font-bold text-2xl">Enterprise</h2>
                <p className="text-gray-600">For large-scale needs</p>
                <div className="plan tracking-tight mt-4">
                  <h1 className="font-bold text-4xl">
                    $49 <span className="font-normal text-xl text-gray-600">/month</span>
                  </h1>
                </div>
                <button className="bg-gray-200 text-black w-full rounded-md font-semibold py-2.5 mt-6">
                  Get started
                </button>
                <hr className="mt-6" />
                <div className="profi flex flex-col items-start mt-4 space-y-2">
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                  <p>Lorem, ipsum dolor.</p>
                </div>
              </div>
            </div>

          </div>
        <div className="bottam_text text-center">
          <p className="text-gray-600">Need custom Solution? <a className="text-blue-700" href="">Explore enterprise option</a></p>
        </div>
        </div>
       </div>

      </div>
    </section>
  )
}

export default Pricing