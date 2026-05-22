import './FeatureIcons.css'

import sproutSvg from '../assets/features/icon2/sprout_transparent 1.svg'
import leafSvg from '../assets/features/icon2/leaf 2.svg'
import catSvg from '../assets/features/icon3/icon-7.svg'
import truckSvg from '../assets/features/icon4/ICON TRUCK.svg'
import crownSvg from '../assets/features/icon5/icon-6.svg'
import scaleStandSvg from '../assets/features/icon6/1.svg'
import scaleBalanceSvg from '../assets/features/icon6/2.svg'
import chessPieceSvg from '../assets/features/icon7/1.svg'
import chessTagSvg from '../assets/features/icon7/2.svg'
import lockerSvg from '../assets/features/icon8/1.svg'
import keySvg from '../assets/features/icon8/2.svg'

export function IconPerson() {
  return (
    <div className="anim-icon anim-person">
      <svg
        width="110"
        height="120"
        viewBox="0 0 70 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="35" cy="62" rx="24" ry="18" fill="#B49052" />
        <circle className="person-head-bounce" cx="35" cy="28" r="14" fill="#89662F" />
      </svg>
    </div>
  )
}
export function IconPlant() {
  return (
    <div className="anim-icon anim-plant">
      <img src={sproutSvg} alt="" className="plant-sprout" />
      <img src={leafSvg} alt="" className="plant-leaf-anim" />
    </div>
  )
}
export function IconCat() {
  return (
    <div className="anim-icon anim-cat">
      <div className="cat-body-wrap">
        <img src={catSvg} alt="" className="cat-img" />
        <span className="cat-tongue" />
      </div>
    </div>
  )
}

export function IconTruck() {
  return (
    <div className="anim-icon anim-truck">
      <div className="truck-smoke-group">
        <span className="truck-smoke s1" />
        <span className="truck-smoke s2" />
        <span className="truck-smoke s3" />
      </div>
      <img src={truckSvg} alt="" className="truck-img" />
    </div>
  )
}

export function IconCrown() {
  return (
    <div className="anim-icon anim-crown">
      <div className="crown-stars">
        <span className="crown-star st1">✦</span>
        <span className="crown-star st2">✦</span>
        <span className="crown-star st3">✦</span>
      </div>
      <img src={crownSvg} alt="" className="crown-img" />
    </div>
  )
}

export function IconScale() {
  return (
    <div className="anim-icon anim-scale">
      <img src={scaleBalanceSvg} alt="" className="scale-balance" />
      <img src={scaleStandSvg} alt="" className="scale-stand" />
    </div>
  )
}


export function IconChess() {
  return (
    <div className="anim-icon anim-chess">
      <img src={chessPieceSvg} alt="" className="chess-piece" />
      <img src={chessTagSvg} alt="" className="chess-tag" />
    </div>
  )
}

export function IconSafe() {
  return (
    <div className="anim-icon anim-safe">
      <img src={lockerSvg} alt="" className="safe-locker" />
      <img src={keySvg} alt="" className="safe-key" />
    </div>
  )
}
