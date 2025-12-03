import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import score from '../assets/Score.svg'


const Home = () => {
    return (
        <div>
            <div>
                <Nav />
            </div>
            <div className="h-80 mt-30 bg-[#DAE3FF] grid items-center">
                <div>
                <h3 className="text-center font-roboto-regular text-xl mb-5">Your Email content reimagined</h3>
                <p className="text-center font-roboto-light text-lg max-w-[900px] m-auto w-[90%] mb-5">Stop guessing if your message will land. MarketMint moves beyond basic grammar checks and generic AI rewrites, providing the specialized emotional intelligence needed to build trust, close deals, and coach your team to higher performance. We are the Human-in-the-Loop (HIL) engine that polishes your authentic voice.</p>
                 <div className="lg:justify-center text-center">
                            <Link to="/login" className='rounded-[20px] p-2 bg-indigo-400 min-w-[80px] text-center text-white font-roboto-regular'>Start Polishing Your Voice</Link>
                          </div>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 items-center">
              <div className="md:order-1 order-2">
                <div>
                <h3 className="text-center font-roboto-regular text-xl mb-5 mt-10">Your Email content reimagined</h3>
                <p className="text-center font-roboto-light text-lg max-w-[900px] m-auto w-[90%] mb-5">
                    We don't just generate text—we analyze yours. Write your draft, select your target tone (e.g., Sympathetic, Urgent, Professional), and MarketMint instantly calculates your ToneScore (0-100). This score provides a quantifiable, consistent metric to track the emotional effectiveness of your communication, ensuring every message aligns perfectly with your goal and audience profile.
                </p>

                </div>
              </div>
              <div className="md:order-2 order-1">
                  <img src={score} className="mt-10 w-[60%] h-auto md:inline block m-auto"/>
              </div>
            </div>
        </div>
    )
}

export default Home;