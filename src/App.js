import {Component} from 'react'
import {VscBold} from 'react-icons/vsc'
import {GoItalic} from 'react-icons/go'
import {AiOutlineUnderline} from 'react-icons/ai'
import {Icon, TextArea} from './styledComponents'
import './App.css'

// Replace your code here
class App extends Component {
  state = {
    bold: false,
    italic: false,
    underline: false,
  }

  onBold = () => {
    this.setState(prevState => ({bold: !prevState.bold}))
  }

  onItalic = () => {
    this.setState(prevState => ({italic: !prevState.italic}))
  }

  onUnderline = () => {
    this.setState(prevState => ({underline: !prevState.underline}))
  }

  render() {
    const {bold, italic, underline} = this.state
    return (
      <div className="outer-container">
        <div className="inner-container">
          <div className="left-container">
            <h1
              style={{
                color: 'white',
                fontFamily: 'Roboto',
              }}
            >
              Text Editor
            </h1>
            <img
              src="https://assets.ccbp.in/frontend/react-js/text-editor-img.png"
              alt="text editor"
              className="image-styles"
            />
          </div>
          <div className="right-container">
            <ul className="icons-container">
              <li key="bold">
                <Icon
                  data-testid="bold"
                  isSelected={bold}
                  onClick={() => {
                    this.onBold()
                  }}
                >
                  <VscBold />
                </Icon>
              </li>
              <li key="italic">
                <Icon
                  data-testid="italic"
                  isSelected={italic}
                  onClick={() => {
                    this.onItalic()
                  }}
                >
                  <GoItalic />
                </Icon>
              </li>
              <li key="underline">
                <Icon
                  data-testid="underline"
                  isSelected={underline}
                  onClick={() => {
                    this.onUnderline()
                  }}
                >
                  <AiOutlineUnderline />
                </Icon>
              </li>
            </ul>
            <TextArea bold={bold} italic={italic} underline={underline} />
          </div>
        </div>
      </div>
    )
  }
}

export default App
