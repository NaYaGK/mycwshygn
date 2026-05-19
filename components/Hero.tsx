export default function Hero() {
  return (
    <section style={{padding:'50px',display:'flex'}}>
      <div style={{flex:1}}>
        <h1>CWS Hygiene</h1>
        <p>Safe and hygienic solutions</p>
      </div>
      <form style={{flex:1}}>
        <input placeholder="Name" /><br/>
        <input placeholder="Email" /><br/>
        <button>Submit</button>
      </form>
    </section>
  );
}