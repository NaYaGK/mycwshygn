export default function Header() {
  return (
    <header style={{display:'flex',justifyContent:'space-between',padding:'20px',background:'#eee'}}>
      <div><b>CWS</b> HYGIENE</div>
      <nav>
        <a style={{margin:'0 10px'}}>Products</a>
        <a style={{margin:'0 10px'}}>Solutions</a>
      </nav>
      <button style={{background:'red',color:'#fff',padding:'10px 20px',borderRadius:'20px'}}>Contact</button>
    </header>
  );
}