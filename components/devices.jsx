const Screen = ({ kind }) => (
  <div className="screen"><img src={`/screens/${kind}.jpg`} alt="" /></div>
)
export default function Devices({ only }) {
  return (
    <div className={`devices ${only ?? ''}`} aria-hidden="true">
      {only !== 'phone' && <div className="laptop"><div className="lid"><Screen kind="desktop" /></div><div className="base" /></div>}
      {only !== 'desk' && <div className="phone"><span className="island" /><Screen kind="mobile" /></div>}
    </div>
  )
}
