// Write your JS code here
import {Component} from 'react'
import './index.css'

class RegistrationForm extends Component {
  state = {
    firstName: '',
    lastName: '',
    firstNameError: false,
    lastNameError: false,
    isSubmitted: false,
  }

  onChangeFirstName = event => {
    this.setState({
      firstName: event.target.value,
      firstNameError: false,
    })
  }

  onChangeLastName = event => {
    this.setState({
      lastName: event.target.value,
      lastNameError: false,
    })
  }

  onBlurFirstName = () => {
    const {firstName} = this.state

    this.setState({
      firstNameError: firstName === '',
    })
  }

  onBlurLastName = () => {
    const {lastName} = this.state

    this.setState({
      lastNameError: lastName === '',
    })
  }

  onSubmitForm = event => {
    event.preventDefault()

    const {firstName, lastName} = this.state

    const firstNameError = firstName === ''
    const lastNameError = lastName === ''

    if (!firstNameError && !lastNameError) {
      this.setState({
        isSubmitted: true,
      })
    } else {
      this.setState({
        firstNameError,
        lastNameError,
      })
    }
  }

  onSubmitAnotherResponse = () => {
    this.setState({
      firstName: '',
      lastName: '',
      firstNameError: false,
      lastNameError: false,
      isSubmitted: false,
    })
  }

  renderForm = () => {
    const {firstName, lastName, firstNameError, lastNameError} = this.state

    return (
      <form className="form" onSubmit={this.onSubmitForm}>
        <div className="input-container">
          <label className="label" htmlFor="firstName">
            FIRST NAME
          </label>
          <input
            id="firstName"
            type="text"
            className="input"
            placeholder="First name"
            value={firstName}
            onChange={this.onChangeFirstName}
            onBlur={this.onBlurFirstName}
          />
          {firstNameError && <p className="error-message">Required</p>}
        </div>

        <div className="input-container">
          <label className="label" htmlFor="lastName">
            LAST NAME
          </label>
          <input
            id="lastName"
            type="text"
            className="input"
            placeholder="Last name"
            value={lastName}
            onChange={this.onChangeLastName}
            onBlur={this.onBlurLastName}
          />
          {lastNameError && <p className="error-message">Required</p>}
        </div>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
    )
  }

  renderSuccessView = () => (
    <div className="success-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
        alt="success"
        className="success-image"
      />
      <p className="success-heading">Submitted Successfully</p>
      <button
        type="button"
        className="submit-another-btn"
        onClick={this.onSubmitAnotherResponse}
      >
        Submit Another Response
      </button>
    </div>
  )

  render() {
    const {isSubmitted} = this.state

    return (
      <div className="registration-form-container">
        <h1 className="main-heading">Registration</h1>
        <div className="view-container">
          {isSubmitted ? this.renderSuccessView() : this.renderForm()}
        </div>
      </div>
    )
  }
}

export default RegistrationForm
