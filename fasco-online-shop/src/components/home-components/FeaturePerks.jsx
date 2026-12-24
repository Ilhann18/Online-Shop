export default function FeaturePerks({ icon, title, text }) {
    return (
        <div className="featurePerks">
            <img className="featurePerks--icon" src={icon} alt={title} />
            <div>
                <h3 className="featurePerks--title">{title}</h3>
                <p className="featurePerks--text">{text}</p>
            </div>
        </div>
    )
}