<template>
  <div class="container py-4" style="max-width: 900px;">
    <div class="card shadow-sm border-0 rounded-4">
      <div class="card-body p-4">
        <h2 class="card-title mb-1">Job Application Form</h2>
        <p class="mb-4">
          Complete the form below to apply for your preferred role.
        </p>

        <form
          method="post"
          action="http://mercury.swin.edu.au/it000000/formtest.php"
          @submit="handleSubmit"
          novalidate
        >
          <fieldset class="border rounded p-3 mb-4">
            <legend class="form-section-title text-center">Personal Details</legend>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label for="firstName" class="form-label">First Name</label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': errors.firstName }"
                  v-model="form.firstName"
                  @blur="validateField('firstName')"
                />
                <div v-if="errors.firstName" class="invalid-feedback d-block">
                  {{ errors.firstName }}
                </div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="lastName" class="form-label">Last Name</label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': errors.lastName }"
                  v-model="form.lastName"
                  @blur="validateField('lastName')"
                />
                <div v-if="errors.lastName" class="invalid-feedback d-block">
                  {{ errors.lastName }}
                </div>
              </div>
            </div>

            <div class="mb-3">
              <label for="dob" class="form-label">Date of Birth</label>
              <input
                id="dob"
                name="dob"
                type="date"
                class="form-control"
                :class="{ 'is-invalid': errors.dob }"
                v-model="form.dob"
                @blur="validateField('dob')"
              />
              <div v-if="errors.dob" class="invalid-feedback d-block">
                {{ errors.dob }}
              </div>
            </div>
          </fieldset>

          <fieldset class="border rounded p-3 mb-4">
            <legend class="form-section-title text-center">Account Details</legend>

            <div class="mb-3">
              <label for="username" class="form-label">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                class="form-control"
                :class="{ 'is-invalid': errors.username }"
                v-model="form.username"
                @input="validateField('username')"
                @blur="validateField('username')"
              />
              <div v-if="errors.username" class="invalid-feedback d-block">
                {{ errors.username }}
              </div>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label for="password" class="form-label">Password</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  class="form-control"
                  :class="{ 'is-invalid': errors.password }"
                  v-model="form.password"
                  @input="validateField('password')"
                  @blur="validateField('password')"
                />
                <div v-if="errors.password" class="invalid-feedback d-block">
                  {{ errors.password }}
                </div>
              </div>

              <div class="col-md-6 mb-3">
                <label for="confirmPassword" class="form-label">Confirm Password</label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  class="form-control"
                  :class="{ 'is-invalid': errors.confirmPassword }"
                  v-model="form.confirmPassword"
                  @input="validateField('confirmPassword')"
                  @blur="validateField('confirmPassword')"
                />
                <div v-if="errors.confirmPassword" class="invalid-feedback d-block">
                  {{ errors.confirmPassword }}
                </div>
              </div>
            </div>

            <div class="mb-3">
              <label for="email" class="form-label">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                class="form-control"
                :class="{ 'is-invalid': errors.email }"
                v-model="form.email"
                @input="validateField('email')"
                @blur="validateField('email')"
              />
              <div v-if="errors.email" class="invalid-feedback d-block">
                {{ errors.email }}
              </div>
            </div>
          </fieldset>

          <fieldset class="border rounded p-3 mb-4">
           <legend class="form-section-title text-center">Address and Contact</legend>
            <div class="mb-3">
              <label for="streetAddress" class="form-label">Street Address</label>
              <input
                id="streetAddress"
                name="streetAddress"
                type="text"
                class="form-control"
                :class="{ 'is-invalid': errors.streetAddress }"
                v-model="form.streetAddress"
                @blur="validateField('streetAddress')"
              />
              <div v-if="errors.streetAddress" class="invalid-feedback d-block">
                {{ errors.streetAddress }}
              </div>
            </div>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label for="suburb" class="form-label">Suburb</label>
                <input
                  id="suburb"
                  name="suburb"
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': errors.suburb }"
                  v-model="form.suburb"
                  @blur="validateField('suburb')"
                />
                <div v-if="errors.suburb" class="invalid-feedback d-block">
                  {{ errors.suburb }}
                </div>
              </div>

              <div class="col-md-3 mb-3">
                <label for="postcode" class="form-label">Postcode</label>
                <input
                  id="postcode"
                  name="postcode"
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': errors.postcode }"
                  v-model="form.postcode"
                  @blur="validateField('postcode')"
                />
                <div v-if="errors.postcode" class="invalid-feedback d-block">
                  {{ errors.postcode }}
                </div>
              </div>

              <div class="col-md-3 mb-3">
                <label for="mobile" class="form-label">Mobile Number</label>
                <input
                  id="mobile"
                  name="mobile"
                  type="text"
                  class="form-control"
                  :class="{ 'is-invalid': errors.mobile }"
                  v-model="form.mobile"
                  @blur="validateField('mobile')"
                />
                <div v-if="errors.mobile" class="invalid-feedback d-block">
                  {{ errors.mobile }}
                </div>
              </div>
            </div>
          </fieldset>

          <fieldset class="border rounded p-3 mb-4">
            <legend class="form-section-title text-center">Job Preference</legend>

            <div class="mb-3">
              <label for="preferredCategory" class="form-label">Preferred Job Category</label>
              <select
                id="preferredCategory"
                name="preferredCategory"
                class="form-select"
                :class="{ 'is-invalid': errors.preferredCategory }"
                v-model="form.preferredCategory"
                @change="validateField('preferredCategory')"
                @blur="validateField('preferredCategory')"
              >
                <option value="">Select a category</option>
                <option value="AI">AI</option>
                <option value="Data Science">Data Science</option>
                <option value="Web Development">Web Development</option>
              </select>
              <div v-if="errors.preferredCategory" class="invalid-feedback d-block">
                {{ errors.preferredCategory }}
              </div>
            </div>
          </fieldset>

          <div class="d-flex gap-2 mb-3">
            <button
              type="button"
              class="btn btn-outline-secondary"
              @click="showTerms = !showTerms"
            >
              Terms and Conditions
            </button>

            <button type="submit" class="btn btn-submit">Submit</button>
          </div>

          <div v-if="showTerms" class="alert alert-secondary">
            By submitting this application, you confirm that the information provided is accurate and complete.
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'JobApplication',
  data() {
    return {
      showTerms: false,
      form: {
        firstName: '',
        lastName: '',
        username: '',
        password: '',
        confirmPassword: '',
        email: '',
        streetAddress: '',
        suburb: '',
        postcode: '',
        mobile: '',
        dob: '',
        preferredCategory: ''
      },
      errors: {}
    }
  },
  methods: {
    calculateAge(dateString) {
      const dob = new Date(dateString)
      const today = new Date()

      let age = today.getFullYear() - dob.getFullYear()
      const monthDifference = today.getMonth() - dob.getMonth()

      if (
        monthDifference < 0 ||
        (monthDifference === 0 && today.getDate() < dob.getDate())
      ) {
        age--
      }

      return age
    },

    validateField(field) {
      const errors = { ...this.errors }

      const nameRegex = /^[A-Za-z\s]+$/
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      const specialCharRegex = /[$%^&*]/
      const postcodeRegex = /^\d{4}$/
      const mobileRegex = /^04\d{8}$/

      switch (field) {
        case 'firstName':
          if (!this.form.firstName.trim()) {
            errors.firstName = 'First name is required.'
          } else if (!nameRegex.test(this.form.firstName)) {
            errors.firstName = 'First name must contain letters only.'
          } else {
            delete errors.firstName
          }
          break

        case 'lastName':
          if (!this.form.lastName.trim()) {
            errors.lastName = 'Last name is required.'
          } else if (!nameRegex.test(this.form.lastName)) {
            errors.lastName = 'Last name must contain letters only.'
          } else {
            delete errors.lastName
          }
          break

        case 'username':
          if (!this.form.username.trim()) {
            errors.username = 'Username is required.'
          } else if (this.form.username.length < 3) {
            errors.username = 'Username must be at least 3 characters.'
          } else {
            delete errors.username
          }
          break

        case 'password':
          if (!this.form.password) {
            errors.password = 'Password is required.'
          } else if (this.form.password.length < 8) {
            errors.password = 'Password must be at least 8 characters.'
          } else if (!specialCharRegex.test(this.form.password)) {
            errors.password = 'Password must include at least one of $, %, ^, &, *.'
          } else {
            delete errors.password
          }

          if (!this.form.confirmPassword) {
            delete errors.confirmPassword
          } else if (this.form.confirmPassword !== this.form.password) {
            errors.confirmPassword = 'Passwords do not match.'
          } else {
            delete errors.confirmPassword
          }
          break

        case 'confirmPassword':
          if (!this.form.confirmPassword) {
            errors.confirmPassword = 'Please confirm your password.'
          } else if (this.form.confirmPassword !== this.form.password) {
            errors.confirmPassword = 'Passwords do not match.'
          } else {
            delete errors.confirmPassword
          }
          break

        case 'email':
          if (!this.form.email.trim()) {
            errors.email = 'Email is required.'
          } else if (!emailRegex.test(this.form.email)) {
            errors.email = 'Email format is invalid.'
          } else {
            delete errors.email
          }
          break

        case 'streetAddress':
          if (this.form.streetAddress && this.form.streetAddress.length > 40) {
            errors.streetAddress = 'Street address must be 40 characters or fewer.'
          } else {
            delete errors.streetAddress
          }
          break

        case 'suburb':
          if (this.form.suburb && this.form.suburb.length > 20) {
            errors.suburb = 'Suburb must be 20 characters or fewer.'
          } else {
            delete errors.suburb
          }
          break

        case 'postcode':
          if (!this.form.postcode.trim()) {
            errors.postcode = 'Postcode is required.'
          } else if (!postcodeRegex.test(this.form.postcode)) {
            errors.postcode = 'Postcode must be exactly 4 digits.'
          } else {
            delete errors.postcode
          }
          break

        case 'mobile':
          if (!this.form.mobile.trim()) {
            errors.mobile = 'Mobile number is required.'
          } else if (!mobileRegex.test(this.form.mobile)) {
            errors.mobile = 'Mobile number must be 10 digits and start with 04.'
          } else {
            delete errors.mobile
          }
          break

        case 'dob':
          if (!this.form.dob) {
            errors.dob = 'Date of birth is required.'
          } else {
            const dob = new Date(this.form.dob)

            if (isNaN(dob.getTime())) {
              errors.dob = 'Date of birth must be a valid date.'
            } else if (this.calculateAge(this.form.dob) < 16) {
              errors.dob = 'Applicant must be at least 16 years old.'
            } else {
              delete errors.dob
            }
          }
          break

        case 'preferredCategory':
          if (!this.form.preferredCategory) {
            errors.preferredCategory = 'Please select a preferred job category.'
          } else {
            delete errors.preferredCategory
          }
          break
      }

      this.errors = errors
    },

    validateForm() {
      const fields = [
        'firstName',
        'lastName',
        'username',
        'password',
        'confirmPassword',
        'email',
        'streetAddress',
        'suburb',
        'postcode',
        'mobile',
        'dob',
        'preferredCategory'
      ]

      fields.forEach(field => this.validateField(field))

      return Object.keys(this.errors).length === 0
    },

    handleSubmit(event) {
      if (!this.validateForm()) {
        event.preventDefault()
      }
    }
  }
}
</script>