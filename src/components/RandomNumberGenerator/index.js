// Write your code here
import {Component} from 'react'
import './index.css'

class RandomNumberGenerator extends Component {
  state = {randomNum: 0}
  randomValue = () => {
    const randomNumGen = Math.floor(Math.random() * 100)
    this.setState({randomNum: randomNumGen})
  }
  render() {
    const {randomNum} = this.state
    return (
      <div className="bg-container">
        <div className="container">
          <h1 className="heading">Random Number</h1>
          <p className="description">
            Generate a random number in the <br />
            range of 0 to 100
          </p>
          <button
            type="button"
            className="gn-button"
            onClick={this.randomValue}
          >
            Generate
          </button>
          <p className="random-value">{randomNum}</p>
        </div>
      </div>
    )
  }
}
export default RandomNumberGenerator
