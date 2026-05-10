import './MarqueeBar.css'

const marqueeText = [
  'The Looklive Salon',
  '✦ Females Only',
  '✦ 4.9 ★ Google Rating',
  '✦ 143+ Reviews',
  '✦ Bridal Makeup',
  '✦ Facials',
  '✦ Waxing',
  '✦ Hair Spa',
  '✦ Manicure & Pedicure',
  '✦ Skin Care',
  '✦ Book on WhatsApp',
]

export default function MarqueeBar() {
  const text = marqueeText.join('   ')
  return (
    <div className="marquee-bar" role="banner">
      <div className="marquee-wrapper">
        <div className="marquee-track">
          <span>{text} &nbsp;&nbsp;&nbsp;</span>
          <span>{text} &nbsp;&nbsp;&nbsp;</span>
          <span>{text} &nbsp;&nbsp;&nbsp;</span>
        </div>
      </div>
    </div>
  )
}
