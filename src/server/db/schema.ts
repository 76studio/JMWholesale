/**
 * Database schema definitions
 * Using Drizzle ORM
 */
import { 
  pgTable, 
  serial, 
  uuid, 
  varchar, 
  text, 
  timestamp, 
  boolean, 
  integer,
  numeric,
  date,
  json,
  primaryKey,
  foreignKey
} from 'drizzle-orm/pg-core';

// Tenants table
export const tenants = pgTable('tenants', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Users table
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  passwordHash: varchar('password_hash', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// User roles table
export const userRoles = pgTable('user_roles', {
  id: serial('id').primaryKey(),
  userId: uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  role: varchar('role', { length: 50 }).notNull(),
  tenantId: uuid('tenant_id').references(() => tenants.id, { onDelete: 'cascade' }),
}, (table) => {
  return {
    userRoleUnique: primaryKey({ columns: [table.userId, table.role, table.tenantId] }),
  };
});

// Employers table
export const employers = pgTable('employers', {
  id: uuid('id').defaultRandom().primaryKey(),
  tenantId: uuid('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  legalName: varchar('legal_name', { length: 255 }).notNull(),
  tradingName: varchar('trading_name', { length: 255 }),
  payeReference: varchar('paye_reference', { length: 50 }).notNull(),
  accountsOfficeReference: varchar('accounts_office_reference', { length: 50 }).notNull(),
  addressLine1: varchar('address_line1', { length: 255 }),
  addressLine2: varchar('address_line2', { length: 255 }),
  city: varchar('city', { length: 100 }),
  postcode: varchar('postcode', { length: 20 }),
  country: varchar('country', { length: 2 }).default('GB'),
  bacsSun: varchar('bacs_sun', { length: 50 }),
  useBacs: boolean('use_bacs').default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  deletedAt: timestamp('deleted_at'),
});

// Employer settings table
export const employerSettings = pgTable('employer_settings', {
  id: uuid('id').defaultRandom().primaryKey(),
  employerId: uuid('employer_id').notNull().references(() => employers.id, { onDelete: 'cascade' }),
  payslipLogoUrl: text('payslip_logo_url'),
  payslipFooterText: text('payslip_footer_text'),
  payslipShowHours: boolean('payslip_show_hours').default(true),
  journalsMappingId: uuid('journals_mapping_id'),
  aeProviderId: uuid('ae_provider_id'),
  aePostponeDays: integer('ae_postpone_days').default(0),
  aeEarningsBasis: varchar('ae_earnings_basis', { length: 20 }).default('qualifying'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Pay elements table
export const payElements = pgTable('pay_elements', {
  id: uuid('id').defaultRandom().primaryKey(),
  tenantId: uuid('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  employerId: uuid('employer_id').references(() => employers.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 100 }).notNull(),
  type: varchar('type', { length: 20 }).notNull(), // earning, deduction
  taxable: boolean('taxable').default(true),
  nicable: boolean('nicable').default(true),
  preTax: boolean('pre_tax').default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Employees table
export const employees = pgTable('employees', {
  id: uuid('id').defaultRandom().primaryKey(),
  tenantId: uuid('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  employerId: uuid('employer_id').notNull().references(() => employers.id, { onDelete: 'cascade' }),
  firstName: varchar('first_name', { length: 100 }).notNull(),
  lastName: varchar('last_name', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }),
  dob: date('dob'),
  niNumber: varchar('ni_number', { length: 20 }),
  bankSortCode: varchar('bank_sort_code', { length: 10 }),
  bankAccountNumber: varchar('bank_account_number', { length: 20 }),
  status: varchar('status', { length: 20 }).default('active').notNull(),
  taxCode: varchar('tax_code', { length: 20 }).default('1257L'),
  taxBasis: varchar('tax_basis', { length: 20 }).default('cumulative'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Employee contracts table
export const contracts = pgTable('contracts', {
  id: uuid('id').defaultRandom().primaryKey(),
  employeeId: uuid('employee_id').notNull().references(() => employees.id, { onDelete: 'cascade' }),
  startDate: date('start_date').notNull(),
  endDate: date('end_date'),
  payType: varchar('pay_type', { length: 20 }).notNull(), // salary, hourly
  salary: numeric('salary', { precision: 10, scale: 2 }),
  hourlyRate: numeric('hourly_rate', { precision: 10, scale: 2 }),
  workingPattern: varchar('working_pattern', { length: 100 }),
  niCategory: varchar('ni_category', { length: 10 }),
  director: boolean('director').default(false),
  pensionBasis: varchar('pension_basis', { length: 20 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Pay schedules table
export const paySchedules = pgTable('pay_schedules', {
  id: uuid('id').defaultRandom().primaryKey(),
  tenantId: uuid('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  employerId: uuid('employer_id').notNull().references(() => employers.id, { onDelete: 'cascade' }),
  frequency: varchar('frequency', { length: 20 }).notNull(), // weekly, fortnightly, four_weekly, monthly
  paydayRule: varchar('payday_rule', { length: 50 }).notNull(),
  week53: boolean('week53').default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Pay periods table
export const payPeriods = pgTable('pay_periods', {
  id: varchar('id', { length: 20 }).primaryKey(), // e.g., 2025M09
  scheduleId: uuid('schedule_id').notNull().references(() => paySchedules.id, { onDelete: 'cascade' }),
  startDate: date('start_date').notNull(),
  endDate: date('end_date').notNull(),
  payday: date('payday').notNull(),
  status: varchar('status', { length: 20 }).default('open').notNull(), // open, locked, processed
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Payroll runs table
export const runs = pgTable('runs', {
  id: uuid('id').defaultRandom().primaryKey(),
  tenantId: uuid('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  employerId: uuid('employer_id').notNull().references(() => employers.id, { onDelete: 'cascade' }),
  scheduleId: uuid('schedule_id').notNull().references(() => paySchedules.id, { onDelete: 'cascade' }),
  periodId: varchar('period_id', { length: 20 }).notNull().references(() => payPeriods.id, { onDelete: 'cascade' }),
  status: varchar('status', { length: 20 }).default('draft').notNull(), // draft, calculated, approved, submitted, paid, closed
  totalGross: numeric('total_gross', { precision: 12, scale: 2 }),
  totalNet: numeric('total_net', { precision: 12, scale: 2 }),
  totalTax: numeric('total_tax', { precision: 12, scale: 2 }),
  totalEeNic: numeric('total_ee_nic', { precision: 12, scale: 2 }),
  totalErNic: numeric('total_er_nic', { precision: 12, scale: 2 }),
  totalPension: numeric('total_pension', { precision: 12, scale: 2 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Employee calculations table
export const employeeCalculations = pgTable('employee_calculations', {
  id: uuid('id').defaultRandom().primaryKey(),
  runId: uuid('run_id').notNull().references(() => runs.id, { onDelete: 'cascade' }),
  employeeId: uuid('employee_id').notNull().references(() => employees.id, { onDelete: 'cascade' }),
  gross: numeric('gross', { precision: 10, scale: 2 }).notNull(),
  preTaxDeductions: numeric('pre_tax_deductions', { precision: 10, scale: 2 }).default('0'),
  tax: numeric('tax', { precision: 10, scale: 2 }).default('0'),
  eeNic: numeric('ee_nic', { precision: 10, scale: 2 }).default('0'),
  slLoan: numeric('sl_loan', { precision: 10, scale: 2 }).default('0'),
  pgLoan: numeric('pg_loan', { precision: 10, scale: 2 }).default('0'),
  net: numeric('net', { precision: 10, scale: 2 }).notNull(),
  erNic: numeric('er_nic', { precision: 10, scale: 2 }).default('0'),
  erPension: numeric('er_pension', { precision: 10, scale: 2 }).default('0'),
  apprenticeshipLevy: numeric('apprenticeship_levy', { precision: 10, scale: 2 }).default('0'),
  calculationDetails: json('calculation_details'),
  checks: json('checks'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// RTI submissions table
export const rtiSubmissions = pgTable('rti_submissions', {
  id: uuid('id').defaultRandom().primaryKey(),
  tenantId: uuid('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  employerId: uuid('employer_id').notNull().references(() => employers.id, { onDelete: 'cascade' }),
  runId: uuid('run_id').references(() => runs.id),
  type: varchar('type', { length: 10 }).notNull(), // FPS, EPS
  taxMonth: integer('tax_month'),
  status: varchar('status', { length: 20 }).default('queued').notNull(), // queued, submitted, accepted, rejected
  correlationId: varchar('correlation_id', { length: 100 }),
  submissionData: json('submission_data'),
  responseData: json('response_data'),
  errors: json('errors'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Pension providers table
export const pensionProviders = pgTable('pension_providers', {
  id: uuid('id').defaultRandom().primaryKey(),
  tenantId: uuid('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 100 }).notNull(),
  type: varchar('type', { length: 20 }).notNull(), // NEST, Peoples, Aviva, Other
  config: json('config'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Payment batches table
export const paymentBatches = pgTable('payment_batches', {
  id: uuid('id').defaultRandom().primaryKey(),
  tenantId: uuid('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  employerId: uuid('employer_id').notNull().references(() => employers.id, { onDelete: 'cascade' }),
  runId: uuid('run_id').notNull().references(() => runs.id, { onDelete: 'cascade' }),
  scheme: varchar('scheme', { length: 20 }).notNull(), // BACS_STD18, FASTER_PAYMENTS
  processingDate: date('processing_date').notNull(),
  status: varchar('status', { length: 20 }).default('generated').notNull(), // generated, paid, cancelled
  count: integer('count').default(0),
  netSum: numeric('net_sum', { precision: 12, scale: 2 }).default('0'),
  hashTotal: varchar('hash_total', { length: 100 }),
  valueDate: date('value_date'),
  fileContent: text('file_content'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Webhooks table
export const webhooks = pgTable('webhooks', {
  id: uuid('id').defaultRandom().primaryKey(),
  tenantId: uuid('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  url: text('url').notNull(),
  secret: varchar('secret', { length: 255 }).notNull(),
  events: json('events').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Audit events table
export const auditEvents = pgTable('audit_events', {
  id: uuid('id').defaultRandom().primaryKey(),
  tenantId: uuid('tenant_id').notNull().references(() => tenants.id, { onDelete: 'cascade' }),
  actor: varchar('actor', { length: 255 }).notNull(),
  ip: varchar('ip', { length: 50 }),
  userAgent: text('user_agent'),
  action: varchar('action', { length: 100 }).notNull(),
  entity: varchar('entity', { length: 100 }).notNull(),
  entityId: varchar('entity_id', { length: 100 }).notNull(),
  at: timestamp('at').defaultNow().notNull(),
  diff: json('diff'),
});

