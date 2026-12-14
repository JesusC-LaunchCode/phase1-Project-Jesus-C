import "../App.css"
{/*Created component in order to add a simple animation and pass it to my HomePage.jsx*/}
function LoadingSpinner() {
    return (
        <div className="spinner-animation" aria-label="Loading">
            <div className="spinner"></div>

        </div>
    );
}

export default LoadingSpinner;