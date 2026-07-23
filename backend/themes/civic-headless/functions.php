<?php
/**
 * Theme Name: Civic Headless
 * Theme URI:  https://github.com/koushik/civic-portal
 * Description: Minimal headless WordPress theme for Civic Portal.
 *              Disables all front-end rendering and sets CORS headers for the
 *              WPGraphQL endpoint consumed by the Next.js frontend.
 * Version:     1.0.0
 * Author:      Civic Portal
 * License:     GPL-2.0-or-later
 * Text Domain: civic-headless
 */

declare(strict_types=1);

// ─── Headless mode: redirect front-end requests to the frontend app ───────────

add_action( 'template_redirect', function (): void {
    if ( is_admin() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
        return;
    }
    $frontend_url = defined( 'CIVIC_FRONTEND_URL' )
        ? CIVIC_FRONTEND_URL
        : ( getenv( 'CIVIC_FRONTEND_URL' ) ?: 'http://localhost:3000' );

    wp_redirect( $frontend_url, 302 );
    exit;
} );

// ─── CORS headers for WPGraphQL ───────────────────────────────────────────────

add_action( 'send_headers', function (): void {
    $allowed_origins = [
        'http://localhost:3000',
        'https://civic-portal.vercel.app',
    ];
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ( in_array( $origin, $allowed_origins, true ) ) {
        header( 'Access-Control-Allow-Origin: ' . $origin );
        header( 'Access-Control-Allow-Credentials: true' );
        header( 'Access-Control-Allow-Methods: GET, POST, OPTIONS' );
        header( 'Access-Control-Allow-Headers: Content-Type, Authorization' );
    }
} );

// ─── Remove unnecessary WordPress features for headless ───────────────────────

remove_action( 'wp_head', 'wp_generator' );
remove_action( 'wp_head', 'wlwmanifest_link' );
remove_action( 'wp_head', 'rsd_link' );
remove_action( 'wp_head', 'wp_shortlink_wp_head' );

// Disable emojis
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );

// ─── Increase GraphQL query depth limit ───────────────────────────────────────

add_filter( 'graphql_query_max_depth', fn() => 20 );
add_filter( 'graphql_query_max_complexity', fn() => 5000 );

// ─── Allow post types and meta in GraphQL introspection ───────────────────────

add_filter( 'graphql_connection_max_query_amount', fn() => 100 );
