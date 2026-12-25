import { ChevronRight, Moon } from 'lucide-react'
import { AppleLeaf, Document, Drop, Scale } from '../icons.jsx'
import { href } from '../router.js'
import { litres, store } from '../store.js'
import { Row, Screen } from '../ui.jsx'

export function Tile({ icon: Icon, title, value, sub, to }) {
  return (
    <a className="tile" href={href(to)}>
      <Icon />
      <span>
        <b>{title}</b>
        <strong>{value}</strong>
        {sub && <small>{sub}</small>}
      </span>
    </a>
  )
}

export function Home({ notifications }) {
  const left = 2000 - store.water
  return (
    <Screen tab="Home" notifications={notifications}>
      <div className="today">
        <h1>Today</h1>
        <span>18 Jan 2027</span>
      </div>
      <div className="tiles">
        <Tile
          icon={Moon}
          title="Sleep"
          value={store.sleep}
          sub={store.sleep === '7h 30m' ? '30 min more than your 7-day average' : 'Last night'}
          to="02.7"
        />
        <Tile
          icon={Drop}
          title="Water"
          value={`${litres(store.water).slice(0, -2)} of 2 L`}
          sub={left > 0 ? `${left} ml to goal` : 'Goal reached'}
          to="02.6"
        />
      </div>
      <div className="stack home-rows">
        <Row
          icon={AppleLeaf}
          title="Nutrition"
          sub="Breakfast and lunch logged"
          value="1,240 kcal"
          to="02.4"
          chevron={false}
          className="teal"
        />
        <Row
          icon={Scale}
          title="Weight"
          sub="Down 0.3 kg this week"
          value="68.4 kg"
          to="02.5"
          chevron={false}
          className="coral"
        />
        <Row
          icon={Document}
          title="New blood test"
          sub="3 results to confirm before saving."
          note={
            <span className="review">
              Review <ChevronRight />
            </span>
          }
          to="02.3.3"
          chevron={false}
        />
      </div>
    </Screen>
  )
}
