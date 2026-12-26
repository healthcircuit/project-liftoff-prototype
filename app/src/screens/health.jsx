import {
  Activity,
  BicepsFlexed,
  ChartNoAxesColumn,
  GlassWater,
  HeartPulse,
  Moon,
  Plus,
  Soup,
  Upload,
  Wheat,
} from 'lucide-react'
import { BarChart, LineChart } from '../charts.jsx'
import {
  AppleLeaf,
  BigSun,
  Bottle,
  Bubble,
  BubblingTube,
  Cuff,
  Cup,
  Curry,
  Dawn,
  Document,
  Drop,
  Molecule,
  Oximeter,
  Roti,
  Scale,
  TestTubeLevel,
  Thermo,
  WaterDrop,
} from '../icons.jsx'
import { href } from '../router.js'
import { litres, minutes, store } from '../store.js'
import { Badge, Button, Facts, Notice, Row, Screen, Sheet, Stats } from '../ui.jsx'

const DAYS = [15, 16, 17, 18, 19, 20, 21]
const TODAY = '21 Jan 2027'

const log = (label, to) => (
  <Button to={to} icon={Plus}>
    {label}
  </Button>
)
const logReading = log('Log reading', '02.2.2')
const logMeal = log('Log meal', '02.4.2')
const logWeight = log('Log weight', '02.5.2')
const logWater = log('Log water', '02.6.3')
const logSleep = log('Log sleep', '02.7.3')
const uploadReport = (
  <Button to="02.1.4" icon={Upload}>
    Upload report
  </Button>
)
const low = <Badge kind="low">Low</Badge>

export function Health() {
  return (
    <Screen tab="Health">
      <div className="stack hub">
        <Row icon={Document} title="Medical records" sub="Reports and prescriptions" to="02.1" />
        <Row icon={Activity} title="Vitals" sub="Blood pressure, heart rate and more" to="02.2" />
        <Row icon={TestTubeLevel} title="Biomarkers" sub="Lab results over time" to="02.3" />
        <Row icon={AppleLeaf} title="Nutrition" sub="Meals, calories and macros" to="02.4" />
        <div className="picks">
          <Pick icon={Scale} label="Weight" to="02.5" />
          <Pick icon={Drop} label="Water" to="02.6" />
          <Pick icon={Moon} label="Sleep" to="02.7" />
        </div>
      </div>
    </Screen>
  )
}

function Pick({ icon: Icon, label, to, onClick }) {
  return (
    <a className="pick" href={href(to)} onClick={onClick}>
      {Icon && <Icon />}
      <span>{label}</span>
    </a>
  )
}

function Empty({ title, footer, icon, heading, text }) {
  return (
    <Screen tab="Health" back="02" title={title} footer={footer}>
      <Notice icon={icon} title={heading} text={text} />
    </Screen>
  )
}

function Source({ title, to }) {
  return (
    <>
      <h2 className="section">Source</h2>
      <Row icon={Document} title={title} sub={TODAY} link="View" to={to} />
    </>
  )
}

function Added({ from, children }) {
  return (
    <>
      <div className="added">
        <h2>Added from a {from}</h2>
        <p>{TODAY}</p>
      </div>
      <div className="stack lead">{children}</div>
    </>
  )
}

function Hero({ icon: Icon, over, value, under, badge, className = '' }) {
  return (
    <div className={`hero ${className}`}>
      {Icon && <Icon />}
      {over && <p>{over}</p>}
      <strong>
        {value}
        {badge}
      </strong>
      {under && <p>{under}</p>}
    </div>
  )
}

function Panel({ title, legend, children }) {
  return (
    <section className="card panel">
      <div>
        <h2>{title}</h2>
        {legend}
      </div>
      {children}
    </section>
  )
}

function Recent({ title, items }) {
  return (
    <>
      <h2 className="section">{title}</h2>
      <Facts className="recent" items={items} />
    </>
  )
}

function Tracker({ title, trends, footer, overlay, children }) {
  return (
    <Screen
      dense
      tab="Health"
      back="02"
      title={title}
      footer={footer}
      overlay={overlay}
      action={
        <a className="trends" href={href(trends)}>
          <ChartNoAxesColumn /> Trends
        </a>
      }
    >
      <ol className="days">
        {['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Today'].map((day, i) => (
          <li key={day} aria-current={day === 'Today' ? 'date' : undefined}>
            {day}
            <span>{DAYS[i]}</span>
          </li>
        ))}
      </ol>
      {children}
    </Screen>
  )
}

/* Vitals */

export function Vitals() {
  return (
    <Screen tab="Health" back="02" title="Vitals" footer={logReading}>
      <p className="caption">Latest readings</p>
      <div className="stack">
        <Row icon={Cuff} title="Blood pressure" sub={TODAY} value="118/76" unit="mmHg" to="02.2.1" />
        <Row icon={HeartPulse} title="Heart rate" sub={TODAY} value="72" unit="bpm" />
        <Row icon={Oximeter} title="Oxygen saturation" sub="20 Jan 2027" value="98%" />
        <Row icon={Thermo} title="Temperature" sub="20 Jan 2027" value="36.7" unit="°C" />
      </div>
    </Screen>
  )
}

const PRESSURE = [
  { name: 'Systolic', color: '#0a3fd6', data: [117, 119, 116, 117, 120, 119, 118] },
  { name: 'Diastolic', color: '#0fae9e', data: [74, 75, 74, 75, 78, 77, 76] },
]

export function BloodPressure() {
  return (
    <Screen tab="Health" dense back="02.2" title="Blood pressure" footer={logReading}>
      <Hero
        value="118/76"
        under={
          <>
            mmHg
            <br />
            {TODAY}
          </>
        }
      />
      <Panel
        title="Last 7 days"
        legend={PRESSURE.map(({ name, color }) => (
          <span key={name} className="legend" style={{ '--key': color }}>
            {name}
          </span>
        ))}
      >
        <LineChart
          label="Blood pressure from 15 to 21 January. Systolic stays between 116 and 120, diastolic between 74 and 78."
          days={DAYS}
          series={PRESSURE}
          min={70}
          max={130}
          ticks={[70, 80, 90, 100, 110, 120, 130]}
          height={130}
        />
      </Panel>
      <Recent
        title="Recent readings"
        items={[
          [TODAY, '118/76'],
          ['19 Jan 2027', '120/78'],
          ['17 Jan 2027', '116/74'],
        ]}
      />
    </Screen>
  )
}

export function VitalsAdded() {
  return (
    <Screen tab="Health" back="02.2" title="Vitals" footer={logReading}>
      <Added from="prescription">
        <Row icon={Cuff} title="Blood pressure" sub="118/76 mmHg" to="02.2.1" />
        <Row icon={HeartPulse} title="Heart rate" sub="72 bpm" />
      </Added>
      <Source title="Prescription" to="02.1.2" />
    </Screen>
  )
}

export const VitalsEmpty = () => (
  <Empty
    title="Vitals"
    footer={logReading}
    icon={HeartPulse}
    heading="No readings yet"
    text="Log a reading or upload a medical record."
  />
)

/* Biomarkers */

export function Biomarkers() {
  return (
    <Screen tab="Health" back="02" title="Biomarkers" footer={uploadReport}>
      <p className="caption">Latest results</p>
      <div className="stack">
        <Row icon={TestTubeLevel} title="Haemoglobin" sub={TODAY} value="13.8" unit="g/dL" to="02.3.1" />
        <Row icon={BigSun} title="Vitamin D" badge={low} sub={TODAY} value="18" unit="ng/mL" to="02.3.2" />
        <Row icon={Drop} title="Fasting glucose" sub={TODAY} value="92" unit="mg/dL" />
        <Row icon={Molecule} title="Vitamin B12" sub="18 Jan 2027" value="420" unit="pg/mL" />
      </div>
    </Screen>
  )
}

export function Haemoglobin() {
  return (
    <Screen tab="Health" dense back="02.3" title="Haemoglobin" footer={uploadReport}>
      <Hero
        value="13.8"
        under={
          <>
            g/dL
            <br />
            {TODAY}
          </>
        }
      />
      <Panel title="Last 3 tests">
        <LineChart
          label="Haemoglobin rose from 13.1 in July to 13.5 in October and 13.8 in January."
          days={['Jul', 'Oct', 'Jan']}
          series={[{ name: 'Haemoglobin', color: '#0a3fd6', data: [13.1, 13.5, 13.8] }]}
          min={12}
          max={13.8}
          height={128}
          values
        />
      </Panel>
      <Recent
        title="Recent results"
        items={[
          [TODAY, '13.8'],
          ['21 Oct 2026', '13.5'],
          ['21 Jul 2026', '13.1'],
        ]}
      />
    </Screen>
  )
}

export function VitaminD() {
  return (
    <Screen tab="Health" back="02.3" title="Vitamin D" footer={uploadReport}>
      <Hero className="medium" value="18 ng/mL" badge={low} under={TODAY} />
      <div className="card range">
        <h2>Lab reference range</h2>
        <strong>30–100 ng/mL</strong>
        <p>Below this lab’s range.</p>
      </div>
      <Source title="Blood test" to="02.1.4.2" />
    </Screen>
  )
}

export function BiomarkersAdded() {
  return (
    <Screen tab="Health" dense back="02.3" title="Biomarkers" footer={uploadReport}>
      <Added from="blood test">
        <Row icon={TestTubeLevel} title="Haemoglobin" sub="13.8 g/dL" to="02.3.1" />
        <Row icon={BigSun} title="Vitamin D" sub={<>18 ng/mL {low}</>} to="02.3.2" />
        <Row icon={Drop} title="Fasting glucose" sub="92 mg/dL" />
      </Added>
      <Source title="Blood test" to="02.1.4.2" />
    </Screen>
  )
}

export const BiomarkersEmpty = () => (
  <Empty
    title="Biomarkers"
    footer={uploadReport}
    icon={BubblingTube}
    heading="No results yet"
    text="Upload a lab report to see your biomarkers."
  />
)

/* Nutrition */

export function Nutrition() {
  return (
    <Tracker title="Nutrition" trends="02.4.4" footer={logMeal}>
      <Hero className="small" value="1,240 kcal" under="Estimated total" />
      <Stats
        className="macros"
        items={[
          ['Protein', '50 g'],
          ['Carbs', '170 g'],
          ['Fat', '40 g'],
        ]}
      />
      <p className="caption meals">Meals</p>
      <div className="stack slim">
        <Row icon={Dawn} title="Breakfast" value="400 kcal" />
        <Row icon={BigSun} title="Lunch" value="600 kcal" to="02.4.1" />
        <Row icon={AppleLeaf} title="Snack" value="240 kcal" />
      </div>
    </Tracker>
  )
}

export function Meal() {
  return (
    <Screen tab="Health" dense back="02.4" title="Lunch" footer={logMeal}>
      <Hero className="meal" over="21 Jan 2027 · 1:15 pm" value="600 kcal" under="Estimated total" />
      <Stats
        className="macros with-icons"
        items={[
          ['Protein', '25 g', BicepsFlexed],
          ['Carbs', '80 g', Wheat],
          ['Fat', '20 g', Drop],
        ]}
      />
      <h2 className="section">Food items</h2>
      <div className="lines food">
        <Row icon={Roti} title="Roti" sub="2 medium" value="200 kcal" chevron={false} />
        <Row icon={Soup} title="Dal" sub="1 bowl" value="180 kcal" chevron={false} />
        <Row icon={Curry} title="Paneer curry" sub="½ bowl" value="220 kcal" chevron={false} />
      </div>
    </Screen>
  )
}

export function NutritionTrends() {
  return (
    <Screen tab="Health" dense back="02.4" title="Nutrition trends" footer={logMeal}>
      <Hero className="small" over="15–21 Jan 2027" value="1,640 kcal" under="Daily average" />
      <Panel title="Calories">
        <BarChart
          label="Daily calories from 15 to 21 January, between 1,620 and 1,770, with 1,240 so far today."
          days={DAYS}
          data={[1690, 1620, 1760, 1700, 1700, 1770, 1240]}
        />
      </Panel>
      <h2 className="section">Daily macro averages</h2>
      <dl className="facts recent macro-bars">
        {[
          ['Protein', '70 g', 35, '#0a86ff'],
          ['Carbs', '205 g', 84, '#00d5c4'],
          ['Fat', '60 g', 27, '#7a55f5'],
        ].map(([name, value, share, color]) => (
          <div key={name}>
            <dt>{name}</dt>
            <span className="meter">
              <span style={{ width: `${share}%`, background: color }} />
            </span>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Screen>
  )
}

export const NutritionEmpty = () => (
  <Empty
    title="Nutrition"
    footer={logMeal}
    icon={AppleLeaf}
    heading="No meals yet"
    text="Describe your meal or share a photo in Chat."
  />
)

/* Weight */

export function Weight() {
  return (
    <Tracker title="Weight" trends="02.5.1" footer={logWeight}>
      <Hero icon={Scale} value="68.4 kg" under="Today at 7:30 am" />
      <Stats
        items={[
          ['7-day average', '68.6 kg'],
          ['7-day change', '−0.4 kg'],
        ]}
      />
    </Tracker>
  )
}

export function WeightTrends() {
  return (
    <Screen tab="Health" dense back="02.5" title="Weight trends" footer={logWeight}>
      <Hero value="68.4 kg" under={TODAY} className="spaced" />
      <Panel title="Last 7 days">
        <LineChart
          label="Weight fell from 68.8 kg on 15 January to 68.4 kg on 21 January."
          days={DAYS}
          series={[{ name: 'Weight', color: '#0a3fd6', data: [68.8, 68.7, 68.6, 68.7, 68.6, 68.5, 68.4] }]}
          min={67.9}
          max={68.9}
          height={128}
        />
      </Panel>
      <Recent
        title="Recent readings"
        items={[
          [TODAY, '68.4 kg'],
          ['20 Jan 2027', '68.5 kg'],
          ['19 Jan 2027', '68.6 kg'],
        ]}
      />
    </Screen>
  )
}

export function WeightAdded() {
  return (
    <Screen tab="Health" back="02.5" title="Weight" footer={logWeight}>
      <Added from="prescription">
        <Row icon={Scale} title="Weight" sub="68.4 kg" to="02.5.1" />
      </Added>
      <Source title="Prescription" to="02.1.2" />
    </Screen>
  )
}

export const WeightEmpty = () => (
  <Empty
    title="Weight"
    footer={logWeight}
    icon={Scale}
    heading="No readings yet"
    text="Log your first weight in Chat."
  />
)

/* Water */

const drink = (ml) => () => {
  store.water += ml
  store.lastDrink = `${ml} mL · now`
}

export function Water({ sheet }) {
  return (
    <Tracker
      title="Water"
      trends="02.6.1"
      footer={logWater}
      overlay={
        sheet && (
          <Sheet title="Log water" close="02.6" centered>
            <div className="picks">
              <Pick icon={Cup} label="200 mL" to="02.6" onClick={drink(200)} />
              <Pick icon={GlassWater} label="250 mL" to="02.6" onClick={drink(250)} />
              <Pick icon={Bottle} label="500 mL" to="02.6" onClick={drink(500)} />
            </div>
            <Row icon={Bubble} title="Other amount in Chat" to="02.6.2" className="other" />
          </Sheet>
        )
      }
    >
      <Hero className={sheet ? 'compact' : ''} icon={WaterDrop} value={litres(store.water)} under="Today’s total" />
      <Stats
        items={[
          ['Last drink', store.lastDrink],
          ['7-day average', '1.8 L'],
        ]}
      />
    </Tracker>
  )
}

export function WaterTrends() {
  return (
    <Screen tab="Health" dense back="02.6" title="Water trends" footer={logWater}>
      <Hero className="small" over="15–21 Jan 2027" value="1.8 L" under="Daily average" />
      <Panel title="Water intake">
        <BarChart
          label={`Daily water from 15 to 21 January, between 1.7 and 1.9 litres, with ${litres(store.water)} so far today.`}
          days={DAYS}
          data={[1800, 1700, 1900, 1800, 1800, 1900, store.water]}
        />
      </Panel>
      <Recent
        title="Recent days"
        items={[
          [TODAY, litres(store.water)],
          ['20 Jan 2027', '1.9 L'],
          ['19 Jan 2027', '1.8 L'],
        ]}
      />
    </Screen>
  )
}

export const WaterEmpty = () => (
  <Empty
    title="Water"
    footer={logWater}
    icon={WaterDrop}
    heading="No water logged yet"
    text="Log your first drink to get started."
  />
)

/* Sleep */

const slept = (duration, bedtime) => () => {
  store.sleep = duration
  store.bedtime = bedtime
}

export function Sleep({ sheet }) {
  return (
    <Tracker
      title="Sleep"
      trends="02.7.1"
      footer={logSleep}
      overlay={
        sheet && (
          <Sheet title="Log sleep" close="02.7" centered>
            <div className="picks">
              <Pick label="7h" to="02.7" onClick={slept('7h', '11:00 pm')} />
              <Pick label="7h 30m" to="02.7" onClick={slept('7h 30m', '10:30 pm')} />
              <Pick label="8h" to="02.7" onClick={slept('8h', '10:00 pm')} />
            </div>
            <Row icon={Bubble} title="Other duration in Chat" to="02.7.2" className="other" />
          </Sheet>
        )
      }
    >
      <Hero className={sheet ? 'compact' : ''} icon={Moon} value={store.sleep} under="Last night" />
      <Stats
        items={[
          ['Bedtime', store.bedtime],
          ['Wake-up', '6:00 am'],
        ]}
      />
    </Tracker>
  )
}

export function SleepTrends() {
  return (
    <Screen tab="Health" dense back="02.7" title="Sleep trends" footer={logSleep}>
      <Hero className="small" over="15–21 Jan 2027" value="7h 15m" under="Nightly average" />
      <Panel title="Sleep duration">
        <BarChart
          label={`Nightly sleep from 15 to 21 January, about 7 hours, with ${store.sleep} last night.`}
          days={DAYS}
          data={[435, 435, 435, 435, 420, 435, minutes(store.sleep)]}
        />
      </Panel>
      <Recent
        title="Recent nights"
        items={[
          [TODAY, store.sleep],
          ['20 Jan 2027', '7h 15m'],
          ['19 Jan 2027', '7h 00m'],
        ]}
      />
    </Screen>
  )
}

export const SleepEmpty = () => (
  <Empty
    title="Sleep"
    footer={logSleep}
    icon={Moon}
    heading="No sleep logged yet"
    text="Log your first night to get started."
  />
)
