import picture from '../assets/picture.png'

function HeroBanner() {
  return (
    <>
      <div className="header">
        <div className="left">
            <h2>Hello! My Name is</h2>
            <h1>
                Francis<br />
                James<br />
                Omnos<br />
            </h1>
            <h2 className="role"><i>Student</i></h2>
        </div>
        <div className="right">
            <img src={picture} alt="" />
        </div>
      </div>
    </>
  )
}

export default HeroBanner