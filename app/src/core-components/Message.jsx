import { Document } from '../icons.jsx'

export const Me = ({ children }) => <p className="bubble me">{children}</p>

export const Bot = ({ children }) => <p className="bubble bot">{children}</p>

export const FileMessage = ({ name }) => (
  <p className="bubble me file">
    <Document /> {name}
  </p>
)

export const StatusMessage = ({ icon: Icon, tone, children }) => (
  <div className={`bubble bot ${tone}`}>
    <Icon />
    <p>{children}</p>
  </div>
)
