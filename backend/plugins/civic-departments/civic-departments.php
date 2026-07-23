<?php
/**
 * Plugin Name: Civic Departments
 * Plugin URI:  https://github.com/koushik/civic-portal
 * Description: Registers custom post types and meta fields for the Civic Portal headless CMS.
 *              Creates "Departments" and "City Services" post types exposed via WPGraphQL.
 * Version:     1.0.0
 * Author:      Civic Portal
 * License:     GPL-2.0-or-later
 * Text Domain: civic-departments
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

// ─── Post Types ──────────────────────────────────────────────────────────────

/**
 * Register the "Department" custom post type.
 */
function civic_register_department_post_type(): void {
    $labels = [
        'name'                  => _x( 'Departments', 'Post type general name', 'civic-departments' ),
        'singular_name'         => _x( 'Department', 'Post type singular name', 'civic-departments' ),
        'menu_name'             => _x( 'Departments', 'Admin Menu text', 'civic-departments' ),
        'add_new'               => __( 'Add New', 'civic-departments' ),
        'add_new_item'          => __( 'Add New Department', 'civic-departments' ),
        'new_item'              => __( 'New Department', 'civic-departments' ),
        'edit_item'             => __( 'Edit Department', 'civic-departments' ),
        'view_item'             => __( 'View Department', 'civic-departments' ),
        'all_items'             => __( 'All Departments', 'civic-departments' ),
        'search_items'          => __( 'Search Departments', 'civic-departments' ),
        'not_found'             => __( 'No departments found.', 'civic-departments' ),
        'not_found_in_trash'    => __( 'No departments found in Trash.', 'civic-departments' ),
        'featured_image'        => __( 'Department Photo', 'civic-departments' ),
        'set_featured_image'    => __( 'Set department photo', 'civic-departments' ),
        'remove_featured_image' => __( 'Remove department photo', 'civic-departments' ),
    ];

    $args = [
        'labels'              => $labels,
        'public'              => true,
        'publicly_queryable'  => true,
        'show_ui'             => true,
        'show_in_menu'        => true,
        'query_var'           => true,
        'rewrite'             => [ 'slug' => 'departments' ],
        'capability_type'     => 'post',
        'has_archive'         => true,
        'hierarchical'        => false,
        'menu_position'       => 5,
        'menu_icon'           => 'dashicons-building',
        'supports'            => [ 'title', 'editor', 'thumbnail', 'excerpt', 'revisions' ],
        'show_in_rest'        => true,       // REST API
        'show_in_graphql'     => true,       // WPGraphQL
        'graphql_single_name' => 'department',
        'graphql_plural_name' => 'departments',
    ];

    register_post_type( 'department', $args );
}
add_action( 'init', 'civic_register_department_post_type' );

/**
 * Register the "City Service" custom post type.
 */
function civic_register_city_service_post_type(): void {
    $labels = [
        'name'               => _x( 'City Services', 'Post type general name', 'civic-departments' ),
        'singular_name'      => _x( 'City Service', 'Post type singular name', 'civic-departments' ),
        'menu_name'          => _x( 'City Services', 'Admin Menu text', 'civic-departments' ),
        'add_new_item'       => __( 'Add New Service', 'civic-departments' ),
        'edit_item'          => __( 'Edit Service', 'civic-departments' ),
        'all_items'          => __( 'All Services', 'civic-departments' ),
        'search_items'       => __( 'Search Services', 'civic-departments' ),
        'not_found'          => __( 'No services found.', 'civic-departments' ),
    ];

    $args = [
        'labels'              => $labels,
        'public'              => true,
        'publicly_queryable'  => true,
        'show_ui'             => true,
        'show_in_menu'        => true,
        'query_var'           => true,
        'rewrite'             => [ 'slug' => 'services' ],
        'capability_type'     => 'post',
        'has_archive'         => true,
        'hierarchical'        => false,
        'menu_position'       => 6,
        'menu_icon'           => 'dashicons-list-view',
        'supports'            => [ 'title', 'editor', 'thumbnail', 'excerpt' ],
        'show_in_rest'        => true,
        'show_in_graphql'     => true,
        'graphql_single_name' => 'cityService',
        'graphql_plural_name' => 'cityServices',
    ];

    register_post_type( 'city_service', $args );
}
add_action( 'init', 'civic_register_city_service_post_type' );

// ─── Taxonomy ─────────────────────────────────────────────────────────────────

/**
 * Register "Service Category" taxonomy on city_service.
 */
function civic_register_service_category(): void {
    $labels = [
        'name'              => _x( 'Service Categories', 'taxonomy general name', 'civic-departments' ),
        'singular_name'     => _x( 'Service Category', 'taxonomy singular name', 'civic-departments' ),
        'search_items'      => __( 'Search Service Categories', 'civic-departments' ),
        'all_items'         => __( 'All Service Categories', 'civic-departments' ),
        'edit_item'         => __( 'Edit Service Category', 'civic-departments' ),
        'update_item'       => __( 'Update Service Category', 'civic-departments' ),
        'add_new_item'      => __( 'Add New Service Category', 'civic-departments' ),
        'new_item_name'     => __( 'New Service Category Name', 'civic-departments' ),
        'menu_name'         => __( 'Service Categories', 'civic-departments' ),
    ];

    $args = [
        'hierarchical'        => true,
        'labels'              => $labels,
        'show_ui'             => true,
        'show_in_rest'        => true,
        'show_in_graphql'     => true,
        'graphql_single_name' => 'serviceCategory',
        'graphql_plural_name' => 'serviceCategories',
        'rewrite'             => [ 'slug' => 'service-category' ],
    ];

    register_taxonomy( 'service_category', [ 'city_service' ], $args );
}
add_action( 'init', 'civic_register_service_category' );

// ─── Custom Meta Fields ───────────────────────────────────────────────────────

/**
 * Register meta fields for departments, exposed to REST + GraphQL.
 */
function civic_register_department_meta(): void {
    $string_meta = [
        'department_head'  => 'Department Head (full name and title)',
        'department_phone' => 'Main phone number',
        'department_email' => 'Public email address',
        'department_hours' => 'Office hours (e.g. Mon–Fri 8 am – 5 pm)',
        'department_address' => 'Street address (leave blank to use City Hall address)',
    ];

    foreach ( $string_meta as $key => $description ) {
        register_post_meta( 'department', $key, [
            'show_in_rest'      => true,
            'single'            => true,
            'type'              => 'string',
            'description'       => $description,
            'sanitize_callback' => 'sanitize_text_field',
            'auth_callback'     => fn() => current_user_can( 'edit_posts' ),
            // WPGraphQL field registration
            'show_in_graphql'   => true,
        ] );
    }
}
add_action( 'init', 'civic_register_department_meta' );

// ─── GraphQL Meta Field Resolvers ─────────────────────────────────────────────

/**
 * Expose department meta fields to WPGraphQL via graphql_register_types action.
 */
function civic_register_graphql_meta_fields(): void {
    if ( ! function_exists( 'register_graphql_field' ) ) {
        return;
    }

    $fields = [
        'departmentHead'    => [ 'meta_key' => 'department_head',    'description' => 'Name of the department head' ],
        'departmentPhone'   => [ 'meta_key' => 'department_phone',   'description' => 'Main phone number' ],
        'departmentEmail'   => [ 'meta_key' => 'department_email',   'description' => 'Public email address' ],
        'departmentHours'   => [ 'meta_key' => 'department_hours',   'description' => 'Office hours' ],
        'departmentAddress' => [ 'meta_key' => 'department_address', 'description' => 'Street address' ],
    ];

    foreach ( $fields as $graphql_field => $config ) {
        register_graphql_field(
            'Department',
            $graphql_field,
            [
                'type'        => 'String',
                'description' => $config['description'],
                'resolve'     => static function ( $department ) use ( $config ) {
                    return get_post_meta( $department->databaseId, $config['meta_key'], true ) ?: null;
                },
            ]
        );
    }
}
add_action( 'graphql_register_types', 'civic_register_graphql_meta_fields' );

// ─── Admin Meta Box ───────────────────────────────────────────────────────────

/**
 * Add a clean meta box for department fields in the admin editor.
 */
function civic_add_department_meta_box(): void {
    add_meta_box(
        'civic_department_details',
        __( 'Department Details', 'civic-departments' ),
        'civic_render_department_meta_box',
        'department',
        'side',
        'high'
    );
}
add_action( 'add_meta_boxes', 'civic_add_department_meta_box' );

function civic_render_department_meta_box( WP_Post $post ): void {
    wp_nonce_field( 'civic_department_meta', 'civic_department_nonce' );

    $fields = [
        'department_head'    => [ 'label' => 'Department Head', 'placeholder' => 'e.g. Jane Smith, Director' ],
        'department_phone'   => [ 'label' => 'Phone Number',    'placeholder' => 'e.g. (555) 300-1000' ],
        'department_email'   => [ 'label' => 'Email Address',   'placeholder' => 'e.g. dept@city.gov' ],
        'department_hours'   => [ 'label' => 'Office Hours',    'placeholder' => 'e.g. Mon–Fri 8 am – 5 pm' ],
        'department_address' => [ 'label' => 'Address',         'placeholder' => 'Leave blank for City Hall' ],
    ];

    echo '<table class="form-table" style="width:100%">';
    foreach ( $fields as $key => $field ) {
        $value = esc_attr( (string) get_post_meta( $post->ID, $key, true ) );
        printf(
            '<tr>
                <th scope="row" style="padding:6px 4px"><label for="%1$s">%2$s</label></th>
                <td style="padding:6px 4px">
                    <input type="text" id="%1$s" name="%1$s" value="%3$s"
                           placeholder="%4$s" class="widefat" />
                </td>
            </tr>',
            esc_attr( $key ),
            esc_html( $field['label'] ),
            $value,
            esc_attr( $field['placeholder'] )
        );
    }
    echo '</table>';
}

/**
 * Save department meta box data.
 */
function civic_save_department_meta( int $post_id ): void {
    if (
        ! isset( $_POST['civic_department_nonce'] ) ||
        ! wp_verify_nonce( $_POST['civic_department_nonce'], 'civic_department_meta' ) ||
        ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) ||
        ! current_user_can( 'edit_post', $post_id )
    ) {
        return;
    }

    $keys = [ 'department_head', 'department_phone', 'department_email', 'department_hours', 'department_address' ];
    foreach ( $keys as $key ) {
        if ( isset( $_POST[ $key ] ) ) {
            update_post_meta( $post_id, $key, sanitize_text_field( wp_unslash( $_POST[ $key ] ) ) );
        }
    }
}
add_action( 'save_post_department', 'civic_save_department_meta' );

// ─── Admin Columns ────────────────────────────────────────────────────────────

function civic_department_columns( array $columns ): array {
    $new = [];
    foreach ( $columns as $key => $label ) {
        $new[ $key ] = $label;
        if ( 'title' === $key ) {
            $new['department_head']  = __( 'Department Head', 'civic-departments' );
            $new['department_phone'] = __( 'Phone', 'civic-departments' );
        }
    }
    return $new;
}
add_filter( 'manage_department_posts_columns', 'civic_department_columns' );

function civic_department_column_content( string $column, int $post_id ): void {
    if ( in_array( $column, [ 'department_head', 'department_phone' ], true ) ) {
        echo esc_html( (string) get_post_meta( $post_id, $column, true ) );
    }
}
add_action( 'manage_department_posts_custom_column', 'civic_department_column_content', 10, 2 );

// ─── Flush Rewrite Rules on Activation ───────────────────────────────────────

register_activation_hook( __FILE__, static function (): void {
    civic_register_department_post_type();
    civic_register_city_service_post_type();
    flush_rewrite_rules();
} );

register_deactivation_hook( __FILE__, 'flush_rewrite_rules' );
