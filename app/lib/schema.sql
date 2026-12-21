CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  userid VARCHAR(100) NOT NULL UNIQUE,
  password TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT,
  image_url VARCHAR(500),
  tags VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS estimate_submissions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  business_name VARCHAR(100),
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  old_website VARCHAR(255),
  website_design_approach VARCHAR(40) NOT NULL DEFAULT 'business'
    CHECK (website_design_approach IN ('portfolio', 'blog', 'ecommerce', 'business', 'saas', 'nonprofit', 'educational', 'other')),
  page_count VARCHAR(50) NOT NULL DEFAULT '',
  mobile_first BOOLEAN DEFAULT TRUE,
  website_description TEXT NOT NULL DEFAULT '',
  convert_old_website BOOLEAN DEFAULT FALSE,
  backend VARCHAR(50) NOT NULL DEFAULT '',
  database_type VARCHAR(50) NOT NULL DEFAULT '',
  delivery_timeframe VARCHAR(50) NOT NULL DEFAULT '',
  budget VARCHAR(50) NOT NULL DEFAULT '',
  timeline VARCHAR(50) NOT NULL DEFAULT '',
  additional_info TEXT,
  submitted_at TIMESTAMPTZ DEFAULT NOW(),
  status VARCHAR(20) NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'in_review', 'quoted', 'accepted', 'rejected'))
);

CREATE TABLE IF NOT EXISTS social_handles (
  id SERIAL PRIMARY KEY,
  estimate_id INT NOT NULL REFERENCES estimate_submissions(id) ON DELETE CASCADE,
  platform VARCHAR(50) NOT NULL,
  handle VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS frontend_technologies (
  id SERIAL PRIMARY KEY,
  tech_name VARCHAR(50) UNIQUE NOT NULL
);

INSERT INTO frontend_technologies (tech_name) VALUES
  ('React'), ('Vue.js'), ('Angular'), ('Next.js'), ('Svelte'),
  ('HTML/CSS/JavaScript'), ('Bootstrap'), ('Tailwind CSS'),
  ('html'), ('css'), ('javascript'), ('react'), ('vue'),
  ('angular'), ('nextjs'), ('svelte'), ('bootstrap'), ('tailwind')
ON CONFLICT (tech_name) DO NOTHING;

CREATE TABLE IF NOT EXISTS submission_frontend (
  submission_id INT NOT NULL REFERENCES estimate_submissions(id) ON DELETE CASCADE,
  tech_id INT NOT NULL REFERENCES frontend_technologies(id) ON DELETE CASCADE,
  PRIMARY KEY (submission_id, tech_id)
);

CREATE TABLE IF NOT EXISTS integrations (
  id SERIAL PRIMARY KEY,
  integration_name VARCHAR(100) UNIQUE NOT NULL
);

INSERT INTO integrations (integration_name) VALUES
  ('Social Media'), ('Analytics'), ('Email Marketing'),
  ('CRM'), ('Payment Processing'), ('Chat/Support'),
  ('Content Management'), ('E-commerce')
ON CONFLICT (integration_name) DO NOTHING;

CREATE TABLE IF NOT EXISTS submission_integrations (
  submission_id INT NOT NULL REFERENCES estimate_submissions(id) ON DELETE CASCADE,
  integration_id INT NOT NULL REFERENCES integrations(id) ON DELETE CASCADE,
  PRIMARY KEY (submission_id, integration_id)
);

CREATE TABLE IF NOT EXISTS payment_gateway_options (
  id SERIAL PRIMARY KEY,
  estimate_id INT NOT NULL REFERENCES estimate_submissions(id) ON DELETE CASCADE,
  enabled BOOLEAN DEFAULT FALSE,
  gateway VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS google_ads_info (
  id SERIAL PRIMARY KEY,
  estimate_id INT NOT NULL REFERENCES estimate_submissions(id) ON DELETE CASCADE,
  run_ads BOOLEAN DEFAULT FALSE,
  budget VARCHAR(50),
  keywords TEXT,
  campaign_type VARCHAR(50),
  location_targeting VARCHAR(100),
  has_account BOOLEAN DEFAULT FALSE,
  need_management BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS proposals (
  id SERIAL PRIMARY KEY,
  proposal_id VARCHAR(16) NOT NULL UNIQUE,
  client_name VARCHAR(100) NOT NULL,
  client_phone VARCHAR(20) NOT NULL,
  client_email VARCHAR(100) NOT NULL,
  company_name VARCHAR(100) NOT NULL,
  company_phone VARCHAR(20) NOT NULL,
  company_email VARCHAR(100) NOT NULL,
  old_website_url VARCHAR(255),
  pdf_google_drive_link VARCHAR(500) NOT NULL,
  payment_policies TEXT NOT NULL,
  total_amount NUMERIC(10, 2) NOT NULL,
  advance_payment_count INT NOT NULL DEFAULT 0,
  milestone_count INT NOT NULL DEFAULT 0,
  milestones JSONB DEFAULT '[]'::jsonb,
  notes TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'sent', 'viewed', 'accepted', 'paid', 'completed', 'expired', 'rejected')),
  payment_status VARCHAR(20) NOT NULL DEFAULT 'pending'
    CHECK (payment_status IN ('pending', 'partially_paid', 'fully_paid')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  viewed_at TIMESTAMPTZ,
  created_by INT
);

CREATE TABLE IF NOT EXISTS proposal_payments (
  id SERIAL PRIMARY KEY,
  proposal_id VARCHAR(16) NOT NULL REFERENCES proposals(proposal_id) ON DELETE CASCADE,
  payment_type VARCHAR(20) NOT NULL CHECK (payment_type IN ('advance', 'milestone', 'full')),
  milestone_id INT,
  amount NUMERIC(10, 2) NOT NULL,
  payment_method VARCHAR(50),
  razorpay_order_id VARCHAR(100),
  razorpay_payment_id VARCHAR(100) UNIQUE,
  transaction_id VARCHAR(100),
  payment_date TIMESTAMPTZ,
  status VARCHAR(20) NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'initiated', 'completed', 'failed', 'refunded')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS proposal_audit_log (
  id SERIAL PRIMARY KEY,
  proposal_id VARCHAR(16) NOT NULL,
  action VARCHAR(100) NOT NULL,
  changed_by INT,
  details TEXT,
  old_value JSONB,
  new_value JSONB,
  ip_address VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS invoices (
  id SERIAL PRIMARY KEY,
  invoice_id VARCHAR(32) NOT NULL UNIQUE,
  proposal_id VARCHAR(16) NOT NULL REFERENCES proposals(proposal_id) ON DELETE CASCADE,
  invoice_type VARCHAR(20) NOT NULL CHECK (invoice_type IN ('milestone', 'full')),
  milestone_id INT,
  razorpay_invoice_id VARCHAR(100) NOT NULL UNIQUE,
  razorpay_short_url VARCHAR(500),
  amount NUMERIC(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'INR',
  status VARCHAR(20) NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'issued', 'partially_paid', 'paid', 'cancelled', 'expired', 'deleted')),
  generated_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS query_execution_log (
  id SERIAL PRIMARY KEY,
  query_text TEXT,
  status VARCHAR(20),
  details TEXT,
  executed_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_estimates_email ON estimate_submissions(email);
CREATE INDEX IF NOT EXISTS idx_estimates_submitted_at ON estimate_submissions(submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_estimates_status ON estimate_submissions(status);
CREATE INDEX IF NOT EXISTS idx_proposals_client_email ON proposals(client_email);
CREATE INDEX IF NOT EXISTS idx_proposals_status ON proposals(status);
CREATE INDEX IF NOT EXISTS idx_proposals_payment_status ON proposals(payment_status);
CREATE INDEX IF NOT EXISTS idx_proposals_created_at ON proposals(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_payments_proposal_id ON proposal_payments(proposal_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON proposal_payments(status);
CREATE INDEX IF NOT EXISTS idx_audit_proposal_id ON proposal_audit_log(proposal_id);
CREATE INDEX IF NOT EXISTS idx_invoices_proposal_id ON invoices(proposal_id);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON invoices(status);
CREATE INDEX IF NOT EXISTS idx_invoices_generated_at ON invoices(generated_at DESC);

CREATE OR REPLACE VIEW vw_estimate_submissions_complete AS
SELECT
  es.id AS submission_id,
  es.name,
  es.business_name,
  es.email,
  es.phone,
  es.old_website,
  es.website_design_approach,
  es.page_count,
  es.mobile_first,
  es.website_description,
  es.convert_old_website,
  es.backend,
  es.database_type,
  es.delivery_timeframe,
  es.budget,
  es.timeline,
  es.additional_info,
  es.submitted_at,
  es.status,
  pg.enabled AS payment_gateway_enabled,
  pg.gateway AS payment_gateway_type,
  ga.run_ads AS google_ads_enabled,
  ga.budget AS google_ads_budget,
  ga.keywords AS google_ads_keywords,
  ga.campaign_type AS google_ads_campaign_type,
  ga.location_targeting AS google_ads_location,
  ga.has_account AS google_ads_has_account,
  ga.need_management AS google_ads_need_management,
  COALESCE(
    (
      SELECT json_agg(ft.tech_name ORDER BY ft.tech_name)
      FROM submission_frontend sf
      JOIN frontend_technologies ft ON sf.tech_id = ft.id
      WHERE sf.submission_id = es.id
    ),
    '[]'::json
  ) AS frontend_technologies,
  COALESCE(
    (
      SELECT json_agg(i.integration_name ORDER BY i.integration_name)
      FROM submission_integrations si
      JOIN integrations i ON si.integration_id = i.id
      WHERE si.submission_id = es.id
    ),
    '[]'::json
  ) AS integrations,
  COALESCE(
    (
      SELECT json_agg(json_build_object('platform', sh.platform, 'handle', sh.handle))
      FROM social_handles sh
      WHERE sh.estimate_id = es.id
    ),
    '[]'::json
  ) AS social_handles
FROM estimate_submissions es
LEFT JOIN payment_gateway_options pg ON es.id = pg.estimate_id
LEFT JOIN google_ads_info ga ON es.id = ga.estimate_id;

CREATE OR REPLACE VIEW vw_estimate_submissions_list AS
SELECT
  es.id,
  es.name,
  es.email,
  es.phone,
  es.website_design_approach,
  es.budget,
  es.timeline,
  es.submitted_at,
  es.status
FROM estimate_submissions es
ORDER BY es.submitted_at DESC;
