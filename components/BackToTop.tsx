export default function BackToTop() {
  return (
    <button
      onClick={() => window.scrollTo({top:0,behavior:'smooth'})}
      style={{position:'fixed',bottom:'20px',right:'20px'}}
    >
      ↑
    </button>
  );
}