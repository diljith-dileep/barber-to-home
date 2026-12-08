var BAH_PASSWORD_ITERATIONS = 8000
var BAH_CUSTOMER_SESSION_TTL = 2 * 60 * 60 * 1000
var BAH_REMEMBER_SESSION_TTL = 30 * 24 * 60 * 60 * 1000
var BAH_ADMIN_SESSION_TTL = 2 * 60 * 60 * 1000
var BAH_RESET_TTL = 30 * 60 * 1000
var BAH_MAX_LOGIN_ATTEMPTS = 8
var BAH_LOGIN_WINDOW_MS = 15 * 60 * 1000

var BAH_CUSTOMER_HEADERS = [
  'customer_id',
  'name',
  'email',
  'email_normalized',
  'phone',
  'password_hash',
  'password_salt',
  'password_iterations',
  'created_at',
  'updated_at',
  'status',
]

var BAH_SESSION_HEADERS = [
  'session_id',
  'token_hash',
  'user_type',
  'user_id',
  'created_at',
  'expires_at',
  'revoked_at',
  'remember',
]

var BAH_RESET_HEADERS = [
  'reset_id',
  'customer_id',
  'token_hash',
  'created_at',
  'expires_at',
  'used_at',
]

var BAH_ADMIN_HEADERS = [
  'admin_id',
  'name',
  'email',
  'email_normalized',
  'password_hash',
  'password_salt',
  'password_iterations',
  'created_at',
  'updated_at',
  'status',
]

var BAH_BOOKING_HEADERS = [
  'booking_id',
  'customer',
  'service',
  'amount',
  'status',
  'phone',
  'location',
  'service_id',
  'barber_id',
  'barber_name',
  'booking_date',
  'booking_time',
  'payment_method',
  'notes',
  'source',
  'created_at',
  'updated_at',
]

var BAH_AUTH_ACTIONS = {
  createBooking: true,
  register: true,
  login: true,
  logout: true,
  verifySession: true,
  forgotPassword: true,
  resetPassword: true,
  myBookings: true,
  adminLogin: true,
  adminlogin: true,
  adminVerifySession: true,
  adminverifysession: true,
  adminLogout: true,
  adminlogout: true,
  adminDashboard: true,
  admindashboard: true,
  customers: true,
  bookings: true,
}

function authHandleRequest(e) {
  var params = bah_params_(e)
  var action = String(params.action || '').trim()

  if (!action || !BAH_AUTH_ACTIONS[action]) return null

  try {
    return bah_json_(bah_dispatch_(action, params))
  } catch (error) {
    console.error(error && error.stack ? error.stack : error)
    return bah_json_({
      success: false,
      code: (error && error.code) || 'SERVER_ERROR',
      message:
        (error && error.publicMessage) || 'Something went wrong. Please try again.',
    })
  }
}

function bah_dispatch_(action, params) {
  var db = bah_ensureSchema_()

  switch (action) {
    case 'createBooking':
      return bah_create_booking_(db, params)
    case 'register':
      return bah_register_(db, params)
    case 'login':
      return bah_login_(db, params)
    case 'logout':
      return bah_logout_(db, params)
    case 'verifySession':
      return bah_verify_session_(db, params)
    case 'forgotPassword':
      return bah_forgot_password_(db, params)
    case 'resetPassword':
      return bah_reset_password_(db, params)
    case 'myBookings':
      return bah_my_bookings_(db, params)
    case 'adminLogin':
    case 'adminlogin':
      return bah_admin_login_(db, params)
    case 'adminVerifySession':
    case 'adminverifysession':
      return bah_admin_verify_session_(db, params)
    case 'adminLogout':
    case 'adminlogout':
      return bah_admin_logout_(db, params)
    case 'adminDashboard':
    case 'admindashboard':
      return bah_admin_dashboard_(db, params)
    case 'customers':
      return bah_admin_customers_(db, params)
    case 'bookings':
      return bah_admin_bookings_(db, params)
    default:
      throw bah_fail_('INVALID_ACTION', 'Invalid action: ' + action)
  }
}

function bah_create_booking_(db, params) {
  var name = bah_validate_name_(params.customer || params.customer_name || params.name)
  var phone = bah_validate_phone_(params.phone)
  var location = bah_validate_location_(params.address || params.location)
  var serviceId = bah_string_(params.service_id || params.serviceId).trim()
  var serviceName = bah_string_(params.service || params.service_name || params.serviceName).trim()
  var barberId = bah_string_(params.barber_id || params.barberId).trim().slice(0, 80)
  var barberName = bah_string_(params.barber_name || params.barberName).trim().slice(0, 80)
  var bookingDate = bah_string_(params.booking_date || params.bookingDate).trim()
  var bookingTime = bah_string_(params.booking_time || params.bookingTime).trim()
  var paymentMethod = bah_string_(params.payment_method || params.paymentMethod || 'Cash').trim()
  var notes = bah_string_(params.notes).trim().slice(0, 500)
  var amount = Number(params.amount) || 0
  var lock = LockService.getScriptLock()
  lock.waitLock(10000)

  try {
    var bookings = bah_prepare_sheet_(db.ss, 'Bookings', BAH_BOOKING_HEADERS)
    var now = new Date()
    var booking = {
      booking_id: 'BAH' + bah_new_token_().slice(0, 10).toUpperCase(),
      customer: name,
      service: serviceName,
      phone: phone,
      location: location,
      service_id: serviceId,
      barber_id: barberId,
      barber_name: barberName,
      booking_date: bookingDate,
      booking_time: bookingTime,
      payment_method: paymentMethod,
      amount: amount,
      status: 'Pending',
      notes: notes,
      source: 'Website',
      created_at: now,
      updated_at: now,
    }

    bah_append_row_(bookings, booking)

    return {
      success: true,
      message: 'Your order has been received. We will call you to confirm the visit.',
      booking: bah_safe_booking_(booking),
    }
  } finally {
    lock.releaseLock()
  }
}

function bah_register_(db, params) {
  var name = bah_validate_name_(params.name)
  var email = bah_validate_email_(params.email)
  var emailNormalized = email.toLowerCase()
  var phone = bah_validate_phone_(params.phone)
  var password = bah_validate_password_(params.password)

  if (params.confirmPassword !== undefined) {
    bah_validate_confirmation_(password, params.confirmPassword)
  }

  var lock = LockService.getScriptLock()
  lock.waitLock(10000)

  try {
    if (bah_find_customer_(db.customers, emailNormalized)) {
      throw bah_fail_(
        'EMAIL_EXISTS',
        'An account with this email already exists. Sign in or reset your password.',
      )
    }

    var now = new Date()
    var salt = bah_new_token_()
    var customerId = 'BAH' + bah_new_token_().slice(0, 8).toUpperCase()

    var customer = {
      customer_id: customerId,
      name: name,
      email: email,
      email_normalized: emailNormalized,
      phone: phone,
      password_hash: bah_hash_password_(password, salt, BAH_PASSWORD_ITERATIONS),
      password_salt: salt,
      password_iterations: BAH_PASSWORD_ITERATIONS,
      created_at: now,
      updated_at: now,
      status: 'Active',
    }

    bah_append_row_(db.customers, customer)

    return {
      success: true,
      message: 'Your account has been created. You can now sign in.',
      user: bah_safe_customer_(customer),
    }
  } finally {
    lock.releaseLock()
  }
}

function bah_login_(db, params) {
  var emailNormalized = bah_string_(params.email).trim().toLowerCase()
  var password = bah_string_(params.password)
  var remember = params.remember === true || params.remember === 'true' || params.remember === 1 || params.remember === '1'
  var rateKey = bah_rate_key_('login', emailNormalized)

  if (!bah_email_is_valid_(emailNormalized) || !password) {
    throw bah_fail_('INVALID_CREDENTIALS', 'Invalid email or password.')
  }

  bah_check_rate_limit_(rateKey)

  var customer = bah_find_customer_(db.customers, emailNormalized)

  if (!customer || !bah_is_active_(customer.status) || !customer.password_hash) {
    bah_record_failure_(rateKey)
    throw bah_fail_('INVALID_CREDENTIALS', 'Invalid email or password.')
  }

  var iterations = Number(customer.password_iterations) || BAH_PASSWORD_ITERATIONS
  var candidateHash = bah_hash_password_(password, customer.password_salt, iterations)

  if (!bah_equal_(candidateHash, customer.password_hash)) {
    bah_record_failure_(rateKey)
    throw bah_fail_('INVALID_CREDENTIALS', 'Invalid email or password.')
  }

  bah_clear_rate_limit_(rateKey)

  var session = bah_create_session_(
    db,
    'customer',
    customer.customer_id,
    remember ? BAH_REMEMBER_SESSION_TTL : BAH_CUSTOMER_SESSION_TTL,
    remember,
  )

  return {
    success: true,
    token: session.token,
    expiresAt: session.expiresAt,
    user: bah_safe_customer_(customer),
  }
}

function bah_logout_(db, params) {
  var token = bah_string_(params.token)
  if (token) bah_revoke_session_(db, token, 'customer')

  return { success: true, message: 'You have been signed out.' }
}

function bah_verify_session_(db, params) {
  var session = bah_require_customer_(db, params.token)
  return {
    success: true,
    user: bah_safe_customer_(session.customer),
    expiresAt: bah_iso_(session.session.expires_at),
  }
}

function bah_forgot_password_(db, params) {
  var emailNormalized = bah_string_(params.email).trim().toLowerCase()
  var response = {
    success: true,
    message:
      'If an account exists for this email, a password reset link has been sent.',
  }

  if (!bah_email_is_valid_(emailNormalized)) return response

  var customer = bah_find_customer_(db.customers, emailNormalized)
  if (!customer || !bah_is_active_(customer.status) || !customer.email) return response

  var now = new Date()
  var rawToken = bah_new_token_()
  var resetId = 'RST' + bah_new_token_().slice(0, 8).toUpperCase()

  bah_mark_previous_resets_used_(db, customer.customer_id, now)
  bah_append_row_(db.resets, {
    reset_id: resetId,
    customer_id: customer.customer_id,
    token_hash: bah_sha256_(rawToken),
    created_at: now,
    expires_at: new Date(now.getTime() + BAH_RESET_TTL),
    used_at: '',
  })

  try {
    var properties = PropertiesService.getScriptProperties()
    var origin = bah_safe_origin_(properties.getProperty('APP_URL'))

    if (!origin) {
      console.error('Password reset email skipped: set APP_URL in Script Properties.')
      return response
    }

    var resetUrl = origin + '/reset-password?token=' + encodeURIComponent(rawToken)
    MailApp.sendEmail({
      to: customer.email,
      subject: 'Reset your Barber At Home password',
      body:
        'Hello ' + customer.name + ',\n\n' +
        'We received a request to reset the password for your Barber At Home account.\n\n' +
        'Use this link within 30 minutes to choose a new password:\n' +
        resetUrl + '\n\n' +
        'If you did not request this, you can ignore this email. Your current password will stay unchanged.\n\n' +
        'Barber At Home',
    })
  } catch (error) {
    console.error('Password reset email failed: ' + (error && error.message ? error.message : error))
  }

  return response
}

function bah_reset_password_(db, params) {
  var rawToken = bah_string_(params.token)
  var password = bah_validate_password_(params.password)
  bah_validate_confirmation_(password, params.confirmPassword)

  if (!rawToken) {
    throw bah_fail_('INVALID_RESET', 'This password reset link is invalid or has expired.')
  }

  var lock = LockService.getScriptLock()
  lock.waitLock(10000)

  try {
    var tokenHash = bah_sha256_(rawToken)
    var reset = bah_find_by_(bah_read_rows_(db.resets), 'token_hash', tokenHash)

    if (!reset || reset.used_at || new Date(reset.expires_at).getTime() <= Date.now()) {
      throw bah_fail_('INVALID_RESET', 'This password reset link is invalid or has expired.')
    }

    var customers = bah_read_rows_(db.customers)
    var customer = bah_find_by_(customers, 'customer_id', reset.customer_id)

    if (!customer || !bah_is_active_(customer.status)) {
      throw bah_fail_('INVALID_RESET', 'This password reset link is invalid or has expired.')
    }

    var salt = bah_new_token_()
    var now = new Date()

    bah_update_row_(db.customers, customer._row, {
      password_hash: bah_hash_password_(password, salt, BAH_PASSWORD_ITERATIONS),
      password_salt: salt,
      password_iterations: BAH_PASSWORD_ITERATIONS,
      updated_at: now,
    })

    bah_update_row_(db.resets, reset._row, { used_at: now })
    bah_revoke_all_sessions_(db, 'customer', customer.customer_id, now)

    return {
      success: true,
      message: 'Your password has been updated. Please sign in with your new password.',
    }
  } finally {
    lock.releaseLock()
  }
}

function bah_my_bookings_(db, params) {
  var session = bah_require_customer_(db, params.token)
  var customer = session.customer
  var bookings = bah_read_only_(db.ss, 'Bookings')

  if (!bookings.sheet) {
    return { success: true, count: 0, data: [] }
  }

  var targetId = bah_string_(customer.customer_id).trim().toLowerCase()
  var targetEmail = bah_string_(customer.email).trim().toLowerCase()

  var data = bookings.rows
    .filter(function (row) {
      var rowId = bah_pick_(row, ['customer_id', 'customerid', 'customer_no']).toLowerCase()
      var rowEmail = bah_pick_(row, ['email', 'customer_email', 'mail']).toLowerCase()

      return (
        (targetId && rowId && rowId === targetId) ||
        (targetEmail && rowEmail && rowEmail === targetEmail)
      )
    })
    .map(function (row) {
      return bah_safe_booking_(row)
    })

  return { success: true, count: data.length, data: data }
}

function bah_admin_login_(db, params) {
  var identifier = bah_string_(params.adminId || params.email)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
  var password = bah_string_(params.password)
  var rateKey = bah_rate_key_('admin', identifier)

  if (!identifier || !password) {
    throw bah_fail_('INVALID_CREDENTIALS', 'Invalid admin ID or password.')
  }

  bah_check_rate_limit_(rateKey)

  var admin = bah_find_admin_(db.admins, identifier)

  if (!admin || !bah_is_active_(admin.status) || !admin.password_hash) {
    bah_record_failure_(rateKey)
    throw bah_fail_('INVALID_CREDENTIALS', 'Invalid admin ID or password.')
  }

  var iterations = Number(admin.password_iterations) || BAH_PASSWORD_ITERATIONS
  var candidateHash = bah_hash_password_(password, admin.password_salt, iterations)

  if (!bah_equal_(candidateHash, admin.password_hash)) {
    bah_record_failure_(rateKey)
    throw bah_fail_('INVALID_CREDENTIALS', 'Invalid admin ID or password.')
  }

  bah_clear_rate_limit_(rateKey)

  var session = bah_create_session_(
    db,
    'admin',
    admin.admin_id,
    BAH_ADMIN_SESSION_TTL,
    false,
  )

  return {
    success: true,
    token: session.token,
    expiresAt: session.expiresAt,
    admin: bah_safe_admin_(admin),
  }
}

function bah_admin_verify_session_(db, params) {
  var session = bah_require_admin_(db, params.token)
  return {
    success: true,
    admin: bah_safe_admin_(session.admin),
    expiresAt: bah_iso_(session.session.expires_at),
  }
}

function bah_admin_logout_(db, params) {
  var token = bah_string_(params.token)
  if (token) bah_revoke_session_(db, token, 'admin')
  return { success: true, message: 'Admin session ended.' }
}

function bah_admin_dashboard_(db, params) {
  bah_require_admin_(db, params.token)

  var customers = bah_read_rows_(db.customers)
  var sessions = bah_read_rows_(db.sessions)
  var bookings = bah_read_only_(db.ss, 'Bookings')
  var services = bah_read_only_(db.ss, 'Services')
  var barbers = bah_read_only_(db.ss, 'Barbers')
  var now = Date.now()

  var activeSessions = sessions.filter(function (row) {
    return (
      bah_string_(row.user_type).toLowerCase() === 'customer' &&
      !row.revoked_at &&
      new Date(row.expires_at).getTime() > now
    )
  }).length

  var bookingRows = bookings.rows || []
  var pendingBookings = bookingRows.filter(function (row) {
    return bah_string_(bah_pick_raw_(row, ['status'])).toLowerCase() === 'pending'
  }).length

  return {
    success: true,
    stats: {
      customers: customers.length,
      bookings: bookingRows.length,
      pendingBookings: pendingBookings,
      activeSessions: activeSessions,
      services: bah_count_active_(services.rows || []),
      barbers: bah_count_active_(barbers.rows || []),
    },
  }
}

function bah_admin_customers_(db, params) {
  bah_require_admin_(db, params.token)
  var data = bah_read_rows_(db.customers).map(bah_safe_customer_)
  return { success: true, count: data.length, data: data }
}

function bah_admin_bookings_(db, params) {
  bah_require_admin_(db, params.token)
  var bookings = bah_read_only_(db.ss, 'Bookings')
  var data = (bookings.rows || []).map(bah_safe_booking_)
  return { success: true, count: data.length, data: data }
}

function bah_require_customer_(db, token) {
  var session = bah_find_session_(db, token, 'customer')
  var customer = bah_find_by_(bah_read_rows_(db.customers), 'customer_id', session.user_id)

  if (!customer || !bah_is_active_(customer.status)) {
    bah_update_row_(db.sessions, session._row, { revoked_at: new Date() })
    throw bah_fail_('SESSION_INVALID', 'Your session is no longer valid. Please sign in again.')
  }

  return { session: session, customer: customer }
}

function bah_require_admin_(db, token) {
  var session = bah_find_session_(db, token, 'admin')
  var admin = bah_find_by_(bah_read_rows_(db.admins), 'admin_id', session.user_id)

  if (!admin || !bah_is_active_(admin.status)) {
    bah_update_row_(db.sessions, session._row, { revoked_at: new Date() })
    throw bah_fail_('ADMIN_SESSION_INVALID', 'Your admin session is no longer valid. Please sign in again.')
  }

  return { session: session, admin: admin }
}

function bah_find_session_(db, token, userType) {
  var rawToken = bah_string_(token)
  if (!rawToken) {
    throw bah_fail_(
      userType === 'admin' ? 'ADMIN_SESSION_INVALID' : 'SESSION_INVALID',
      'Please sign in to continue.',
    )
  }

  var tokenHash = bah_sha256_(rawToken)
  var rows = bah_read_rows_(db.sessions)

  for (var index = rows.length - 1; index >= 0; index -= 1) {
    var row = rows[index]
    if (
      bah_string_(row.user_type).toLowerCase() === userType &&
      bah_equal_(bah_string_(row.token_hash), tokenHash)
    ) {
      if (row.revoked_at) {
        throw bah_fail_(
          userType === 'admin' ? 'ADMIN_SESSION_INVALID' : 'SESSION_INVALID',
          'Your session has ended. Please sign in again.',
        )
      }

      var expiresAt = new Date(row.expires_at).getTime()
      if (!expiresAt || expiresAt <= Date.now()) {
        bah_update_row_(db.sessions, row._row, { revoked_at: new Date() })
        throw bah_fail_(
          userType === 'admin' ? 'ADMIN_SESSION_EXPIRED' : 'SESSION_EXPIRED',
          'Your session has expired. Please sign in again.',
        )
      }

      return row
    }
  }

  throw bah_fail_(
    userType === 'admin' ? 'ADMIN_SESSION_INVALID' : 'SESSION_INVALID',
    'Your session is invalid. Please sign in again.',
  )
}

function bah_create_session_(db, userType, userId, ttl, remember) {
  var token = bah_new_token_()
  var now = new Date()
  var expiresAt = new Date(now.getTime() + ttl)

  bah_append_row_(db.sessions, {
    session_id: 'SES' + bah_new_token_().slice(0, 8).toUpperCase(),
    token_hash: bah_sha256_(token),
    user_type: userType,
    user_id: userId,
    created_at: now,
    expires_at: expiresAt,
    revoked_at: '',
    remember: remember ? 'yes' : 'no',
  })

  return { token: token, expiresAt: bah_iso_(expiresAt) }
}

function bah_revoke_session_(db, token, userType) {
  var tokenHash = bah_sha256_(token)
  var rows = bah_read_rows_(db.sessions)

  for (var index = 0; index < rows.length; index += 1) {
    var row = rows[index]
    if (
      bah_string_(row.user_type).toLowerCase() === userType &&
      bah_equal_(bah_string_(row.token_hash), tokenHash) &&
      !row.revoked_at
    ) {
      bah_update_row_(db.sessions, row._row, { revoked_at: new Date() })
      return
    }
  }
}

function bah_revoke_all_sessions_(db, userType, userId, revokedAt) {
  var rows = bah_read_rows_(db.sessions)
  var target = bah_string_(userId)

  rows.forEach(function (row) {
    if (
      bah_string_(row.user_type).toLowerCase() === userType &&
      bah_string_(row.user_id) === target &&
      !row.revoked_at
    ) {
      bah_update_row_(db.sessions, row._row, { revoked_at: revokedAt || new Date() })
    }
  })
}

function bah_find_customer_(prep, emailNormalized) {
  var rows = bah_read_rows_(prep)
  var target = bah_string_(emailNormalized).toLowerCase()

  for (var index = 0; index < rows.length; index += 1) {
    var row = rows[index]
    var stored = row.email_normalized
      ? bah_string_(row.email_normalized).toLowerCase()
      : bah_string_(row.email).trim().toLowerCase()
    if (stored === target) return row
  }

  return null
}

function bah_find_admin_(prep, identifier) {
  var target = bah_string_(identifier).trim().toLowerCase().replace(/\s+/g, ' ')
  if (!target) return null

  var rows = bah_read_rows_(prep)

  for (var index = 0; index < rows.length; index += 1) {
    var row = rows[index]
    var adminId = bah_string_(row.admin_id).trim().toLowerCase().replace(/\s+/g, ' ')
    var storedEmail = row.email_normalized
      ? bah_string_(row.email_normalized).toLowerCase()
      : bah_string_(row.email).trim().toLowerCase()

    if (adminId === target || storedEmail === target) return row
  }

  return null
}

function bah_find_by_(rows, key, value) {
  var target = bah_string_(value)

  for (var index = 0; index < rows.length; index += 1) {
    if (bah_string_(rows[index][key]) === target) return rows[index]
  }

  return null
}

function bah_mark_previous_resets_used_(db, customerId, usedAt) {
  var rows = bah_read_rows_(db.resets)

  rows.forEach(function (row) {
    if (bah_string_(row.customer_id) === bah_string_(customerId) && !row.used_at) {
      bah_update_row_(db.resets, row._row, { used_at: usedAt })
    }
  })
}

function bah_check_rate_limit_(key) {
  var cache = CacheService.getScriptCache()
  var raw = cache.get(key)
  var now = Date.now()
  var attempts = []

  if (raw) {
    try {
      attempts = JSON.parse(raw)
    } catch (error) {
      attempts = []
    }
  }

  attempts = attempts.filter(function (timestamp) {
    return now - Number(timestamp) < BAH_LOGIN_WINDOW_MS
  })

  if (attempts.length >= BAH_MAX_LOGIN_ATTEMPTS) {
    throw bah_fail_(
      'TOO_MANY_ATTEMPTS',
      'Too many attempts. Please wait 15 minutes and try again.',
    )
  }

  cache.put(key, JSON.stringify(attempts), 900)
}

function bah_record_failure_(key) {
  var cache = CacheService.getScriptCache()
  var raw = cache.get(key)
  var now = Date.now()
  var attempts = []

  if (raw) {
    try {
      attempts = JSON.parse(raw)
    } catch (error) {
      attempts = []
    }
  }

  attempts = attempts.filter(function (timestamp) {
    return now - Number(timestamp) < BAH_LOGIN_WINDOW_MS
  })
  attempts.push(now)
  cache.put(key, JSON.stringify(attempts), 900)
}

function bah_clear_rate_limit_(key) {
  CacheService.getScriptCache().remove(key)
}

function bah_rate_key_(prefix, email) {
  return 'bah-rate-' + prefix + '-' + bah_sha256_(bah_string_(email).toLowerCase()).slice(0, 24)
}

function bah_hash_password_(password, salt, iterations) {
  var rounds = Math.max(1000, Math.min(Number(iterations) || BAH_PASSWORD_ITERATIONS, 50000))
  var bytes = Utilities.computeHmacSha256Signature(
    bah_string_(password) + ':' + bah_string_(salt),
    bah_string_(salt),
  )

  for (var round = 1; round < rounds; round += 1) {
    bytes = Utilities.computeHmacSha256Signature(bytes, bah_string_(salt))
  }

  return bah_hex_(bytes)
}

function bah_sha256_(value) {
  return bah_hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bah_string_(value)))
}

function bah_hex_(bytes) {
  return bytes
    .map(function (byte) {
      var value = byte < 0 ? byte + 256 : byte
      return value.toString(16).padStart(2, '0')
    })
    .join('')
}

function bah_equal_(left, right) {
  var a = bah_string_(left)
  var b = bah_string_(right)

  if (a.length !== b.length) return false

  var difference = 0
  for (var index = 0; index < a.length; index += 1) {
    difference |= a.charCodeAt(index) ^ b.charCodeAt(index)
  }

  return difference === 0
}

function bah_new_token_() {
  return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '')
}

function bah_safe_customer_(customer) {
  return {
    customer_id: bah_string_(customer.customer_id),
    name: bah_string_(customer.name),
    email: bah_string_(customer.email),
    phone: bah_string_(customer.phone),
    created_at: bah_iso_(customer.created_at),
  }
}

function bah_safe_admin_(admin) {
  return {
    admin_id: bah_string_(admin.admin_id),
    name: bah_string_(admin.name),
    email: bah_string_(admin.email),
  }
}

function bah_safe_booking_(row) {
  return {
    id: bah_pick_(row, ['booking_id', 'bookingid', 'id']),
    customer: bah_pick_(row, ['customer', 'customer_name', 'name']),
    phone: bah_pick_(row, ['phone', 'customer_phone', 'mobile']),
    email: bah_pick_(row, ['email', 'customer_email', 'mail']),
    location: bah_pick_(row, ['location', 'address', 'customer_address', 'delivery_address']),
    service: bah_pick_(row, ['service', 'service_name']),
    barber: bah_pick_(row, ['barber', 'barber_name']),
    date: bah_pick_(row, ['date', 'booking_date', 'appointment_date']),
    time: bah_pick_(row, ['time', 'booking_time', 'appointment_time', 'slot']),
    amount: bah_pick_(row, ['amount', 'price', 'total']),
    status: bah_pick_(row, ['status']),
    notes: bah_pick_(row, ['notes', 'note', 'instructions']),
    created_at: bah_iso_(bah_pick_raw_(row, ['created_at', 'created', 'timestamp', 'booking_created_at'])),
  }
}

function bah_pick_(row, keys) {
  return bah_string_(bah_pick_raw_(row, keys)).trim()
}

function bah_pick_raw_(row, keys) {
  for (var index = 0; index < keys.length; index += 1) {
    var key = keys[index]
    var value = row[key]
    if (value !== undefined && value !== null && String(value).trim() !== '') return value
  }
  return ''
}

function bah_count_active_(rows) {
  return rows.filter(function (row) {
    var status = bah_string_(bah_pick_raw_(row, ['status'])).trim().toLowerCase()
    return !status || status === 'active'
  }).length
}

function bah_validate_name_(value) {
  var name = bah_string_(value).trim().replace(/\s+/g, ' ')
  if (name.length < 2 || name.length > 80) {
    throw bah_fail_('INVALID_NAME', 'Enter your full name (2-80 characters).')
  }
  if (/[\u0000-\u001f\u007f]/.test(name)) {
    throw bah_fail_('INVALID_NAME', 'Enter a valid full name.')
  }
  return name
}

function bah_validate_email_(value) {
  var email = bah_string_(value).trim()
  if (!bah_email_is_valid_(email)) {
    throw bah_fail_('INVALID_EMAIL', 'Enter a valid email address.')
  }
  return email
}

function bah_email_is_valid_(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(bah_string_(value))
}

function bah_validate_phone_(value) {
  var digits = bah_string_(value).replace(/\D/g, '')
  if (digits.length < 7 || digits.length > 15) {
    throw bah_fail_('INVALID_PHONE', 'Enter a valid phone number (7-15 digits).')
  }
  return digits
}

function bah_validate_location_(value) {
  var location = bah_string_(value).trim().replace(/\s+/g, ' ')
  if (location.length < 5 || location.length > 300) {
    throw bah_fail_(
      'INVALID_LOCATION',
      'Enter your full address or location (5-300 characters).',
    )
  }
  if (/[\u0000-\u001f\u007f]/.test(location)) {
    throw bah_fail_('INVALID_LOCATION', 'Enter a valid address or location.')
  }
  return location
}

function bah_validate_service_name_(value) {
  var service = bah_string_(value).trim().replace(/\s+/g, ' ')
  if (service.length < 2 || service.length > 120) {
    throw bah_fail_('INVALID_SERVICE', 'Choose a valid service before placing your order.')
  }
  return service
}

function bah_validate_password_(value) {
  var password = bah_string_(value)
  if (password.length < 8 || password.length > 128) {
    throw bah_fail_('WEAK_PASSWORD', 'Password must be 8-128 characters.')
  }
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/\d/.test(password)) {
    throw bah_fail_(
      'WEAK_PASSWORD',
      'Use at least one uppercase letter, one lowercase letter and one number.',
    )
  }
  return password
}

function bah_validate_admin_password_(value) {
  var password = bah_string_(value)
  if (password.length < 8 || password.length > 128) {
    throw bah_fail_('WEAK_PASSWORD', 'Admin password must be 8-128 characters.')
  }
  return password
}

function bah_validate_confirmation_(password, confirmation) {
  if (bah_string_(password) !== bah_string_(confirmation)) {
    throw bah_fail_('PASSWORD_MISMATCH', 'Passwords do not match.')
  }
}

function bah_is_active_(status) {
  var normalized = bah_string_(status).trim().toLowerCase()
  return !normalized || normalized === 'active'
}

function bah_safe_origin_(value) {
  var origin = bah_string_(value).trim().replace(/\/+$/, '')
  if (!/^https?:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(origin)) return ''
  return origin
}

function bah_iso_(value) {
  if (!value) return ''
  var date = value instanceof Date ? value : new Date(value)
  if (isNaN(date.getTime())) return bah_string_(value)
  return date.toISOString()
}

function bah_string_(value) {
  if (value === null || value === undefined) return ''
  return String(value)
}

function bah_params_(e) {
  var params = {}

  if (e && e.parameter) {
    Object.keys(e.parameter).forEach(function (key) {
      params[key] = e.parameter[key]
    })
  }

  if (e && e.postData && e.postData.contents) {
    try {
      var body = JSON.parse(e.postData.contents)
      if (body && typeof body === 'object') {
        Object.keys(body).forEach(function (key) {
          params[key] = body[key]
        })
      }
    } catch (error) {
      console.error('Unable to parse request body: ' + (error && error.message ? error.message : error))
    }
  }

  return params
}

function bah_json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  )
}

function bah_fail_(code, message) {
  var error = new Error(message)
  error.code = code
  error.publicMessage = message
  return error
}

function bah_db_() {
  var properties = PropertiesService.getScriptProperties()
  var spreadsheetId = properties.getProperty('SPREADSHEET_ID')
  var spreadsheet = spreadsheetId
    ? SpreadsheetApp.openById(spreadsheetId)
    : SpreadsheetApp.getActiveSpreadsheet()

  if (!spreadsheet) {
    throw bah_fail_(
      'CONFIG',
      'The spreadsheet is not configured. Set SPREADSHEET_ID in Script Properties.',
    )
  }

  return spreadsheet
}

function bah_ensureSchema_() {
  var spreadsheet = bah_db_()

  return {
    ss: spreadsheet,
    customers: bah_prepare_sheet_(spreadsheet, 'Customers', BAH_CUSTOMER_HEADERS),
    sessions: bah_prepare_sheet_(spreadsheet, 'Sessions', BAH_SESSION_HEADERS),
    resets: bah_prepare_sheet_(spreadsheet, 'PasswordResets', BAH_RESET_HEADERS),
    admins: bah_prepare_sheet_(spreadsheet, 'Admins', BAH_ADMIN_HEADERS),
  }
}

function bah_prepare_sheet_(spreadsheet, name, headers) {
  var sheet = spreadsheet.getSheetByName(name)

  if (!sheet) {
    sheet = spreadsheet.insertSheet(name)
  }

  var lastColumn = sheet.getLastColumn()
  var existing = lastColumn > 0 ? sheet.getRange(1, 1, 1, lastColumn).getValues()[0] : []
  var seen = {}

  existing.forEach(function (header) {
    var key = bah_key_(header)
    if (key) seen[key] = true
  })

  var missing = []
  headers.forEach(function (header) {
    var key = bah_key_(header)
    if (!seen[key]) {
      missing.push(header)
      seen[key] = true
    }
  })

  if (missing.length > 0) {
    if (lastColumn === 0) {
      sheet.getRange(1, 1, 1, missing.length).setValues([missing])
    } else {
      sheet.getRange(1, lastColumn + 1, 1, missing.length).setValues([missing])
    }
  }

  if (sheet.getFrozenRows() < 1) sheet.setFrozenRows(1)

  var width = Math.max(sheet.getLastColumn(), 1)
  var headerRow = sheet.getRange(1, 1, 1, width).getValues()[0]
  var columns = {}

  headerRow.forEach(function (header, index) {
    var key = bah_key_(header)
    if (key && !columns[key]) columns[key] = index + 1
  })

  return { sheet: sheet, columns: columns }
}

function bah_append_row_(prep, values) {
  var width = Math.max(prep.sheet.getLastColumn(), 1)
  var row = []

  for (var index = 0; index < width; index += 1) row.push('')

  Object.keys(values).forEach(function (key) {
    var column = prep.columns[bah_key_(key)]
    if (column) row[column - 1] = values[key]
  })

  prep.sheet.appendRow(row)
  return prep.sheet.getLastRow()
}

function bah_read_rows_(prep) {
  var lastRow = prep.sheet.getLastRow()
  if (lastRow < 2) return []

  var width = Math.max(prep.sheet.getLastColumn(), 1)
  var values = prep.sheet.getRange(2, 1, lastRow - 1, width).getValues()

  return values.map(function (row, index) {
    var result = { _row: index + 2 }
    Object.keys(prep.columns).forEach(function (key) {
      result[key] = row[prep.columns[key] - 1]
    })
    return result
  })
}

function bah_update_row_(prep, rowNumber, values) {
  var width = Math.max(prep.sheet.getLastColumn(), 1)
  var range = prep.sheet.getRange(rowNumber, 1, 1, width)
  var row = range.getValues()[0]

  Object.keys(values).forEach(function (key) {
    var column = prep.columns[bah_key_(key)]
    if (column) row[column - 1] = values[key]
  })

  range.setValues([row])
}

function bah_read_only_(spreadsheet, name) {
  var sheet = spreadsheet.getSheetByName(name)
  if (!sheet) return { sheet: null, columns: {}, rows: [] }

  var width = Math.max(sheet.getLastColumn(), 1)
  var headerRow = sheet.getRange(1, 1, 1, width).getValues()[0]
  var columns = {}

  headerRow.forEach(function (header, index) {
    var key = bah_key_(header)
    if (key && !columns[key]) columns[key] = index + 1
  })

  var lastRow = sheet.getLastRow()
  if (lastRow < 2) return { sheet: sheet, columns: columns, rows: [] }

  var values = sheet.getRange(2, 1, lastRow - 1, width).getValues()
  var rows = values.map(function (row, index) {
    var result = { _row: index + 2 }
    Object.keys(columns).forEach(function (key) {
      result[key] = row[columns[key] - 1]
    })
    return result
  })

  return { sheet: sheet, columns: columns, rows: rows }
}

function bah_key_(value) {
  return bah_string_(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

function bah_setupAuth() {
  var db = bah_ensureSchema_()
  var names = [db.customers, db.sessions, db.resets, db.admins].map(function (prep) {
    return prep.sheet.getName()
  })
  var message = 'Auth sheets ready: ' + names.join(', ')
  console.log(message)
  return message
}

function bah_setupAdmin() {
  var properties = PropertiesService.getScriptProperties()
  var emailValue = properties.getProperty('ADMIN_EMAIL')
  var email = emailValue ? bah_validate_email_(emailValue) : ''
  var password = bah_validate_admin_password_(properties.getProperty('ADMIN_PASSWORD'))
  var name = bah_validate_name_(properties.getProperty('ADMIN_NAME') || 'diljith dileep')
  var adminId = bah_string_(properties.getProperty('ADMIN_ID') || 'diljith dileep')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
  var emailNormalized = email.toLowerCase()
  var lock = LockService.getScriptLock()
  lock.waitLock(10000)

  if (!/^[a-z0-9._ -]{3,40}$/.test(adminId)) {
    throw bah_fail_(
      'INVALID_ADMIN_ID',
      'Set ADMIN_ID to 3-40 letters, numbers, spaces, dots, dashes or underscores.',
    )
  }

  try {
    var db = bah_ensureSchema_()
    var existing = bah_find_admin_(db.admins, adminId) || bah_find_customer_(db.admins, emailNormalized)
    var salt = bah_new_token_()
    var now = new Date()
    var values = {
      admin_id: adminId,
      name: name,
      email: email,
      email_normalized: emailNormalized,
      password_hash: bah_hash_password_(password, salt, BAH_PASSWORD_ITERATIONS),
      password_salt: salt,
      password_iterations: BAH_PASSWORD_ITERATIONS,
      updated_at: now,
      status: 'Active',
    }

    if (existing) {
      bah_update_row_(db.admins, existing._row, values)
    } else {
      values.created_at = now
      bah_append_row_(db.admins, values)
    }

    properties.deleteProperty('ADMIN_PASSWORD')

    var message = existing
      ? 'Admin account updated for ' + adminId
      : 'Admin account created for ' + adminId
    console.log(message)
    return message
  } finally {
    lock.releaseLock()
  }
}

function bah_cleanupExpiredSessions() {
  var db = bah_ensureSchema_()
  var now = Date.now()
  var retention = 30 * 24 * 60 * 60 * 1000
  var sessions = bah_read_rows_(db.sessions)
  var deleted = 0

  for (var index = sessions.length - 1; index >= 0; index -= 1) {
    var row = sessions[index]
    var expiresAt = new Date(row.expires_at).getTime()
    var revokedAt = row.revoked_at ? new Date(row.revoked_at).getTime() : 0
    var stale = (expiresAt && expiresAt + retention < now) || (revokedAt && revokedAt + retention < now)

    if (stale) {
      db.sessions.sheet.deleteRow(row._row)
      deleted += 1
    }
  }

  var resets = bah_read_rows_(db.resets)
  for (var resetIndex = resets.length - 1; resetIndex >= 0; resetIndex -= 1) {
    var reset = resets[resetIndex]
    var resetExpiry = new Date(reset.expires_at).getTime()
    if (resetExpiry && resetExpiry + retention < now) {
      db.resets.sheet.deleteRow(reset._row)
      deleted += 1
    }
  }

  var message = 'Removed ' + deleted + ' stale auth records.'
  console.log(message)
  return message
}

function bah_verifyCustomerToken(token) {
  try {
    var db = bah_ensureSchema_()
    var session = bah_require_customer_(db, token)
    return { success: true, customer: bah_safe_customer_(session.customer) }
  } catch (error) {
    return {
      success: false,
      code: (error && error.code) || 'SESSION_INVALID',
      message: (error && error.publicMessage) || 'Please sign in again.',
    }
  }
}

function bah_verifyAdminToken(token) {
  try {
    var db = bah_ensureSchema_()
    var session = bah_require_admin_(db, token)
    return { success: true, admin: bah_safe_admin_(session.admin) }
  } catch (error) {
    return {
      success: false,
      code: (error && error.code) || 'ADMIN_SESSION_INVALID',
      message: (error && error.publicMessage) || 'Please sign in again.',
    }
  }
}
