const words = ['CLUB NIGHTS', 'HALLOWEEN', 'WALKATHONS', "WOMEN'S DAY", 'TOKYO DRIFT 2.0', 'CHRISTMAS', 'WEDDINGS'];

export default function Marquee() {
  return (
    <div className="marquee">
      <div>{[...words, ...words].map((w, i) => <span key={i}>{w} ✳</span>)}</div>
    </div>
  );
}