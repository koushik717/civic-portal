#!/bin/sh
# WP-CLI setup & seed script for Civic Portal
# Runs inside the wpcli container after WordPress is healthy.

set -e

echo "⏳ Waiting for WordPress to be ready..."
until wp core is-installed --path=/var/www/html --allow-root 2>/dev/null; do
  sleep 5
done

echo "✅ WordPress is installed. Seeding demo content..."

# ─── Core settings ────────────────────────────────────────────────────────────
wp option update blogname "Civic Portal — City of Riverside" --path=/var/www/html --allow-root
wp option update blogdescription "Your gateway to city services" --path=/var/www/html --allow-root
wp option update siteurl "http://localhost:8080" --path=/var/www/html --allow-root
wp option update home "http://localhost:8080" --path=/var/www/html --allow-root
wp rewrite structure '/%postname%/' --path=/var/www/html --allow-root
wp option update default_comment_status closed --path=/var/www/html --allow-root

# ─── Theme ────────────────────────────────────────────────────────────────────
wp theme activate civic-headless --path=/var/www/html --allow-root

# ─── Plugins ──────────────────────────────────────────────────────────────────
wp plugin activate civic-departments --path=/var/www/html --allow-root

# Install WPGraphQL
if ! wp plugin is-installed wp-graphql --path=/var/www/html --allow-root; then
  wp plugin install wp-graphql --activate --path=/var/www/html --allow-root
fi

# Install WPGraphQL for ACF (optional, graceful)
if ! wp plugin is-installed wpgraphql-acf --path=/var/www/html --allow-root; then
  wp plugin install wpgraphql-acf --activate --path=/var/www/html --allow-root || true
fi

# ─── Departments ──────────────────────────────────────────────────────────────
create_dept() {
  local title="$1" slug="$2" head="$3" phone="$4" email="$5" hours="$6" content="$7"
  local id
  id=$(wp post create \
    --post_type=department \
    --post_title="$title" \
    --post_name="$slug" \
    --post_status=publish \
    --post_content="$content" \
    --path=/var/www/html --allow-root --porcelain)
  wp post meta update "$id" department_head "$head" --path=/var/www/html --allow-root
  wp post meta update "$id" department_phone "$phone" --path=/var/www/html --allow-root
  wp post meta update "$id" department_email "$email" --path=/var/www/html --allow-root
  wp post meta update "$id" department_hours "$hours" --path=/var/www/html --allow-root
  echo "  Created department: $title (ID $id)"
}

create_dept \
  "Public Works" "public-works" \
  "Maria Gonzalez" "(555) 300-1000" "publicworks@riverside.gov" \
  "Mon–Fri 8 am – 5 pm" \
  "The Public Works Department maintains the city's infrastructure including roads, bridges, water systems, and public spaces."

create_dept \
  "Parks & Recreation" "parks-recreation" \
  "James Okafor" "(555) 300-1100" "parks@riverside.gov" \
  "Mon–Fri 8 am – 6 pm" \
  "Parks & Recreation manages over 40 parks, sports facilities, and community programs for residents of all ages."

create_dept \
  "Planning & Zoning" "planning-zoning" \
  "Sandra Lee" "(555) 300-1200" "planning@riverside.gov" \
  "Mon–Fri 8 am – 4:30 pm" \
  "The Planning Department oversees land use, building permits, zoning ordinances, and long-range city development planning."

create_dept \
  "Police Department" "police" \
  "Chief Robert Dawson" "(555) 911-0000" "police@riverside.gov" \
  "24 / 7" \
  "Riverside PD is committed to serving and protecting the community with integrity, respect, and professionalism."

create_dept \
  "Finance & Budget" "finance-budget" \
  "Dr. Angela Pierce" "(555) 300-1300" "finance@riverside.gov" \
  "Mon–Fri 9 am – 4 pm" \
  "Finance manages the city budget, payroll, accounts payable, purchasing, and financial reporting."

create_dept \
  "City Clerk" "city-clerk" \
  "Michael Torres" "(555) 300-1400" "cityclerk@riverside.gov" \
  "Mon–Fri 8 am – 5 pm" \
  "The City Clerk's office maintains official city records, manages elections, and supports the City Council."

# ─── Services ─────────────────────────────────────────────────────────────────
create_service() {
  local title="$1" slug="$2" category="$3" content="$4"
  local id
  id=$(wp post create \
    --post_type=city_service \
    --post_title="$title" \
    --post_name="$slug" \
    --post_status=publish \
    --post_content="$content" \
    --path=/var/www/html --allow-root --porcelain)
  wp term create service_category "$category" --path=/var/www/html --allow-root 2>/dev/null || true
  wp post term set "$id" service_category "$category" --path=/var/www/html --allow-root || true
  echo "  Created service: $title (ID $id)"
}

create_service "Pothole Reporting" "pothole-reporting" "Public Works" \
  "Report potholes and road damage online. Our crews aim to repair within 5 business days."

create_service "Building Permit Application" "building-permit" "Planning & Zoning" \
  "Apply for residential or commercial building permits. Most permits processed within 10 business days."

create_service "Water Bill Payment" "water-bill-payment" "Finance & Budget" \
  "Pay your water and sewer bill online, set up autopay, or dispute a charge."

create_service "Park Facility Reservation" "park-reservation" "Parks & Recreation" \
  "Reserve a park pavilion, sports field, or picnic area for your event."

create_service "Business License Renewal" "business-license" "Finance & Budget" \
  "Renew your city business license annually. Renewals are due by January 31."

create_service "Police Non-Emergency Line" "police-non-emergency" "Police Department" \
  "For non-emergency incidents, call (555) 911-1000 or submit a report online."

create_service "Noise Complaint" "noise-complaint" "Police Department" \
  "Submit a noise complaint for residential or commercial disturbances."

create_service "Tree Trimming Request" "tree-trimming" "Public Works" \
  "Request city-owned tree trimming for trees near sidewalks and public rights-of-way."

# ─── News posts ───────────────────────────────────────────────────────────────
wp post create \
  --post_type=post \
  --post_title="City Council Approves 2025 Infrastructure Plan" \
  --post_name="city-council-approves-2025-infrastructure-plan" \
  --post_status=publish \
  --post_content="The Riverside City Council unanimously approved a \$42 million infrastructure improvement plan Tuesday night. The package includes resurfacing of 18 miles of residential streets, upgrades to the downtown water main, and new LED streetlighting on Main Street corridor. Work is expected to begin in spring 2025." \
  --path=/var/www/html --allow-root

wp post create \
  --post_type=post \
  --post_title="New Community Center Opens in East Riverside" \
  --post_name="new-community-center-opens-east-riverside" \
  --post_status=publish \
  --post_content="The long-awaited East Riverside Community Center opened its doors to the public this week. The 12,000 sq ft facility features a gymnasium, computer lab, senior lounge, and multipurpose meeting rooms. Hours are Monday through Saturday, 7 am to 9 pm. Membership is free for all Riverside residents." \
  --path=/var/www/html --allow-root

wp post create \
  --post_type=post \
  --post_title="Online Permit Portal Launches — Apply from Home" \
  --post_name="online-permit-portal-launches" \
  --post_status=publish \
  --post_content="Riverside residents can now apply for building and zoning permits entirely online through the new Civic Portal. The system supports residential additions, accessory dwelling units, and fence permits. Commercial permits will be added in Q2 2025. Visit permits.riverside.gov to get started." \
  --path=/var/www/html --allow-root

wp post create \
  --post_type=post \
  --post_title="Free Electronics Recycling Event — August 10" \
  --post_name="free-electronics-recycling-august-10" \
  --post_status=publish \
  --post_content="The Public Works Department is hosting a free electronics recycling drop-off event on Saturday, August 10, from 8 am to 2 pm at the Municipal Services Yard (1200 Industrial Blvd). Accepted items include computers, TVs, phones, and small appliances. No commercial quantities." \
  --path=/var/www/html --allow-root

wp post create \
  --post_type=post \
  --post_title="Water Conservation Program Offers Rebates Through September" \
  --post_name="water-conservation-rebates" \
  --post_status=publish \
  --post_content="Residential customers who install qualifying water-efficient fixtures may receive rebates of up to \$200. Eligible items include high-efficiency toilets, drip irrigation controllers, and weather-based irrigation timers. Applications must be submitted by September 30, 2025." \
  --path=/var/www/html --allow-root

wp post create \
  --post_type=post \
  --post_title="Downtown Farmers Market Returns Every Thursday" \
  --post_name="downtown-farmers-market-thursdays" \
  --post_status=publish \
  --post_content="The beloved Downtown Riverside Farmers Market returns for its 14th season every Thursday from 9 am to 1 pm on Main Street Plaza. Over 40 local vendors will offer fresh produce, baked goods, handcrafted items, and prepared foods. The market runs May through October." \
  --path=/var/www/html --allow-root

wp post create \
  --post_type=post \
  --post_title="City Hiring for 12 Summer Youth Employment Positions" \
  --post_name="summer-youth-employment-positions" \
  --post_status=publish \
  --post_content="The City of Riverside is hiring 12 paid summer interns aged 16–24 through its Youth Works program. Positions span Parks & Recreation, the City Clerk's office, and Public Works. Pay is \$17/hour for 20 hours per week, June through August. Apply at riverside.gov/youthworks by May 15." \
  --path=/var/www/html --allow-root

wp post create \
  --post_type=post \
  --post_title="Budget Town Hall Meetings Scheduled for March" \
  --post_name="budget-town-hall-march" \
  --post_status=publish \
  --post_content="Finance Director Angela Pierce will host three public budget town halls in March to gather community input on the FY 2026 budget priorities. Meetings will be held March 5, 12, and 19 at 6:30 pm at City Hall. Spanish interpretation will be available at all sessions." \
  --path=/var/www/html --allow-root

# ─── WPGraphQL settings ───────────────────────────────────────────────────────
wp option update graphql_general_settings '{"public_introspection_enabled":"on","batch_queries_enabled":"on"}' --format=json --path=/var/www/html --allow-root 2>/dev/null || true

echo "🎉 Civic Portal seed complete!"
echo "   WPGraphQL endpoint: http://localhost:8080/graphql"
echo "   Admin:              http://localhost:8080/wp-admin"
