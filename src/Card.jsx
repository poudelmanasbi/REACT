import manasbipic from './assets/manasbi.jpg'


function Card(){
    return(
        <div className="card">
            <h2>Manasbi Code</h2>
            <img className="card-image" src={manasbipic}></img>
            <p className="card-title">I play games in computer</p>
            
        </div>

    )
}



export default Card