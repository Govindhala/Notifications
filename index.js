const Notification = props => {
  const {text, img, className} = props

  return (
    <div className={`Notification ${className}`}>
      <img className='icon' src={img} />
      <p className='message'>{text}</p>
    </div>
  )
}
const element = (
  <div className='center1'>
    <h1>Notifications</h1>
    <div>
      <Notification
        text='Information Message'
        img='https://assets.ccbp.in/frontend/react-js/primary-icon-img.png'
        className='blue'
      />
      <Notification
        text='Success Message'
        img='https://assets.ccbp.in/frontend/react-js/success-icon-img.png'
        className='green'
      />
      <Notification
        text='Warning Message'
        img='https://assets.ccbp.in/frontend/react-js/warning-icon-img.png'
        className='yellow'
      />
      <Notification
        text='Error Message'
        img='https://assets.ccbp.in/frontend/react-js/danger-icon-img.png'
        className='red'
      />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
