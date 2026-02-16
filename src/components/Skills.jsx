import certs from '../data/certs';

function Skills() {
    return (
        <div className='flex flex-col justify-center items-center gap-6 p-5 md:p-10 content-block-bg'>
            <p className="text-base md:text-2xl font-bold text-title">I have experience with these technologies</p>
            <div aria-hidden="true">
                <img src="https://go-skill-icons.vercel.app/api/icons?i=python,c,cpp,java,javascript,typescript,kotlin,bash,powershell,numpy,scipy,pandas,opencv,pytorch,sklearn,matplotlib,seaborn,qt,flask,fastapi,nodejs,expressjs,spring,react,jquery,tailwind,bootstrap,d3,jest,pytest,junit,selenium,sqlite,postgres,mongodb,firebase,aws,gcp,cmake,docker,githubactions,git,linux,arduino,raspberrypi&perline=15"
                    alt="Programming languages and technologies: Python, C, C++, Java, JavaScript, Kotlin, Bash, PowerShell, NumPy, SciPy, Pandas, OpenCV, PyTorch, Scikit-learn, Matplotlib, Seaborn, Qt, Flask, FastAPI, Node.js, Express.js, Spring, React, jQuery, Tailwind CSS, Bootstrap, D3.js, Jest, Pytest, JUnit, Selenium, SQLite, PostgreSQL, MongoDB, Firebase, AWS, GCP, CMake, Docker, GitHub Actions, Git, Linux, Arduino, Raspberry Pi"
                />
            </div>
            <div className="flex gap-3 sm:gap-4 md:gap-6 items-center md:justify-center w-full overflow-x-auto">
                {certs.map((cert, index) => (
                    <div key={index} className="shrink-0 w-28 sm:w-32 md:w-40">
                        <a key={index} target="_blank" rel="noopener noreferrer"
                            className="shrink-0 w-28 sm:w-32 md:w-40"
                            href={cert.url}
                            aria-label={`${cert.title}`}
                        >
                            <img className="w-full h-auto rounded-xl shadow-md"
                                src={cert.imgUrl}
                                alt={cert.title}
                            />
                        </a>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Skills;