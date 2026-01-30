<?php
/**
 * REST API Endpoints for Forms
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Register REST API routes
 */
function rva_snow_register_rest_routes() {
    register_rest_route( 'rva-snow/v1', '/contact', array(
        'methods'             => 'POST',
        'callback'            => 'rva_snow_handle_contact_form',
        'permission_callback' => '__return_true',
    ) );

    register_rest_route( 'rva-snow/v1', '/quote', array(
        'methods'             => 'POST',
        'callback'            => 'rva_snow_handle_quote_form',
        'permission_callback' => '__return_true',
    ) );
}
add_action( 'rest_api_init', 'rva_snow_register_rest_routes' );

/**
 * Handle contact form submission
 */
function rva_snow_handle_contact_form( WP_REST_Request $request ) {
    $params = $request->get_json_params();

    // Validate required fields
    $required = array( 'name', 'email', 'phone', 'service', 'message' );
    $errors = array();

    foreach ( $required as $field ) {
        if ( empty( $params[ $field ] ) ) {
            $errors[ $field ] = sprintf( __( '%s is required', 'rva-snow-removal' ), ucfirst( $field ) );
        }
    }

    // Validate name
    if ( ! empty( $params['name'] ) ) {
        $name = sanitize_text_field( $params['name'] );
        if ( strlen( $name ) < 2 ) {
            $errors['name'] = __( 'Name must be at least 2 characters', 'rva-snow-removal' );
        } elseif ( strlen( $name ) > 100 ) {
            $errors['name'] = __( 'Name must be less than 100 characters', 'rva-snow-removal' );
        }
    }

    // Validate email
    if ( ! empty( $params['email'] ) && ! is_email( $params['email'] ) ) {
        $errors['email'] = __( 'Please enter a valid email address', 'rva-snow-removal' );
    }

    // Validate phone
    if ( ! empty( $params['phone'] ) ) {
        $phone = preg_replace( '/[^0-9]/', '', $params['phone'] );
        if ( strlen( $phone ) < 10 ) {
            $errors['phone'] = __( 'Phone number must be at least 10 digits', 'rva-snow-removal' );
        }
    }

    // Validate message
    if ( ! empty( $params['message'] ) ) {
        $message = sanitize_textarea_field( $params['message'] );
        if ( strlen( $message ) < 10 ) {
            $errors['message'] = __( 'Message must be at least 10 characters', 'rva-snow-removal' );
        } elseif ( strlen( $message ) > 1000 ) {
            $errors['message'] = __( 'Message must be less than 1000 characters', 'rva-snow-removal' );
        }
    }

    if ( ! empty( $errors ) ) {
        return new WP_REST_Response( array(
            'success' => false,
            'message' => __( 'Please correct the errors below', 'rva-snow-removal' ),
            'errors'  => $errors,
        ), 400 );
    }

    // Sanitize all data
    $data = array(
        'name'    => sanitize_text_field( $params['name'] ),
        'email'   => sanitize_email( $params['email'] ),
        'phone'   => sanitize_text_field( $params['phone'] ),
        'service' => sanitize_text_field( $params['service'] ),
        'message' => sanitize_textarea_field( $params['message'] ),
    );

    // Send email notification
    $email_sent = rva_snow_send_contact_notification( $data );

    if ( ! $email_sent ) {
        return new WP_REST_Response( array(
            'success' => false,
            'message' => __( 'There was an error sending your message. Please try again or call us directly.', 'rva-snow-removal' ),
        ), 500 );
    }

    return new WP_REST_Response( array(
        'success' => true,
        'message' => __( 'Thank you for your message! We\'ll get back to you within 24 hours.', 'rva-snow-removal' ),
    ), 200 );
}

/**
 * Handle quote form submission
 */
function rva_snow_handle_quote_form( WP_REST_Request $request ) {
    $params = $request->get_json_params();

    // Validate required fields
    $required = array( 'name', 'email', 'phone', 'services', 'propertyAddress', 'propertyType', 'preferredContact', 'urgency', 'message' );
    $errors = array();

    foreach ( $required as $field ) {
        if ( empty( $params[ $field ] ) ) {
            $field_label = str_replace( array( 'propertyAddress', 'propertyType', 'preferredContact' ),
                                        array( 'Property Address', 'Property Type', 'Preferred Contact' ),
                                        $field );
            $errors[ $field ] = sprintf( __( '%s is required', 'rva-snow-removal' ), ucfirst( $field_label ) );
        }
    }

    // Validate name
    if ( ! empty( $params['name'] ) ) {
        $name = sanitize_text_field( $params['name'] );
        if ( strlen( $name ) < 2 ) {
            $errors['name'] = __( 'Name must be at least 2 characters', 'rva-snow-removal' );
        } elseif ( strlen( $name ) > 100 ) {
            $errors['name'] = __( 'Name must be less than 100 characters', 'rva-snow-removal' );
        }
    }

    // Validate email
    if ( ! empty( $params['email'] ) && ! is_email( $params['email'] ) ) {
        $errors['email'] = __( 'Please enter a valid email address', 'rva-snow-removal' );
    }

    // Validate phone
    if ( ! empty( $params['phone'] ) ) {
        $phone = preg_replace( '/[^0-9]/', '', $params['phone'] );
        if ( strlen( $phone ) < 10 ) {
            $errors['phone'] = __( 'Phone number must be at least 10 digits', 'rva-snow-removal' );
        }
    }

    // Validate services array
    if ( ! empty( $params['services'] ) ) {
        if ( ! is_array( $params['services'] ) ) {
            $errors['services'] = __( 'Please select at least one service', 'rva-snow-removal' );
        } elseif ( count( $params['services'] ) < 1 ) {
            $errors['services'] = __( 'Please select at least one service', 'rva-snow-removal' );
        } elseif ( count( $params['services'] ) > 6 ) {
            $errors['services'] = __( 'Please select up to 6 services', 'rva-snow-removal' );
        }
    }

    // Validate property address
    if ( ! empty( $params['propertyAddress'] ) ) {
        $address = sanitize_text_field( $params['propertyAddress'] );
        if ( strlen( $address ) < 5 ) {
            $errors['propertyAddress'] = __( 'Please enter a valid address', 'rva-snow-removal' );
        } elseif ( strlen( $address ) > 200 ) {
            $errors['propertyAddress'] = __( 'Address must be less than 200 characters', 'rva-snow-removal' );
        }
    }

    // Validate property type
    $valid_property_types = array( 'residential', 'commercial', 'hoa', 'industrial' );
    if ( ! empty( $params['propertyType'] ) && ! in_array( $params['propertyType'], $valid_property_types ) ) {
        $errors['propertyType'] = __( 'Please select a valid property type', 'rva-snow-removal' );
    }

    // Validate preferred contact
    $valid_contacts = array( 'phone', 'email', 'either' );
    if ( ! empty( $params['preferredContact'] ) && ! in_array( $params['preferredContact'], $valid_contacts ) ) {
        $errors['preferredContact'] = __( 'Please select a valid contact method', 'rva-snow-removal' );
    }

    // Validate urgency
    $valid_urgency = array( 'emergency', 'scheduled', 'seasonal-contract' );
    if ( ! empty( $params['urgency'] ) && ! in_array( $params['urgency'], $valid_urgency ) ) {
        $errors['urgency'] = __( 'Please select a valid urgency level', 'rva-snow-removal' );
    }

    // Validate message
    if ( ! empty( $params['message'] ) ) {
        $message = sanitize_textarea_field( $params['message'] );
        if ( strlen( $message ) < 10 ) {
            $errors['message'] = __( 'Message must be at least 10 characters', 'rva-snow-removal' );
        } elseif ( strlen( $message ) > 1000 ) {
            $errors['message'] = __( 'Message must be less than 1000 characters', 'rva-snow-removal' );
        }
    }

    if ( ! empty( $errors ) ) {
        return new WP_REST_Response( array(
            'success' => false,
            'message' => __( 'Please correct the errors below', 'rva-snow-removal' ),
            'errors'  => $errors,
        ), 400 );
    }

    // Sanitize all data
    $data = array(
        'name'             => sanitize_text_field( $params['name'] ),
        'email'            => sanitize_email( $params['email'] ),
        'phone'            => sanitize_text_field( $params['phone'] ),
        'services'         => array_map( 'sanitize_text_field', $params['services'] ),
        'propertyAddress'  => sanitize_text_field( $params['propertyAddress'] ),
        'propertyType'     => sanitize_text_field( $params['propertyType'] ),
        'preferredContact' => sanitize_text_field( $params['preferredContact'] ),
        'urgency'          => sanitize_text_field( $params['urgency'] ),
        'message'          => sanitize_textarea_field( $params['message'] ),
    );

    // Generate quote ID
    $quote_id = 'QUOTE-' . time();
    $data['quoteId'] = $quote_id;

    // Send email notification
    $email_sent = rva_snow_send_quote_notification( $data );

    if ( ! $email_sent ) {
        return new WP_REST_Response( array(
            'success' => false,
            'message' => __( 'There was an error sending your quote request. Please try again or call us directly.', 'rva-snow-removal' ),
        ), 500 );
    }

    return new WP_REST_Response( array(
        'success' => true,
        'message' => __( 'Thank you! We\'re preparing your custom quote and will contact you shortly.', 'rva-snow-removal' ),
        'quoteId' => $quote_id,
    ), 200 );
}

/**
 * Send contact form notification email
 */
function rva_snow_send_contact_notification( $data ) {
    $contact_info = rva_snow_get_contact_info();
    $admin_email = get_option( 'admin_email' );
    $to = $contact_info['email'] ?: $admin_email;

    $subject = sprintf( '[RVA Snow Removal] New Contact Form: %s', $data['service'] );

    $message = "New contact form submission:\n\n";
    $message .= "Name: {$data['name']}\n";
    $message .= "Email: {$data['email']}\n";
    $message .= "Phone: {$data['phone']}\n";
    $message .= "Service Interest: {$data['service']}\n\n";
    $message .= "Message:\n{$data['message']}\n\n";
    $message .= "---\nSubmitted from: " . home_url() . "\n";
    $message .= "Time: " . current_time( 'mysql' ) . "\n";

    $headers = array(
        'Content-Type: text/plain; charset=UTF-8',
        'From: RVA Snow Removal <' . $admin_email . '>',
        'Reply-To: ' . $data['name'] . ' <' . $data['email'] . '>',
    );

    return wp_mail( $to, $subject, $message, $headers );
}

/**
 * Send quote form notification email
 */
function rva_snow_send_quote_notification( $data ) {
    $contact_info = rva_snow_get_contact_info();
    $admin_email = get_option( 'admin_email' );
    $to = $contact_info['email'] ?: $admin_email;

    $urgency_label = '';
    switch ( $data['urgency'] ) {
        case 'emergency':
            $urgency_label = 'EMERGENCY - URGENT';
            break;
        case 'scheduled':
            $urgency_label = 'Scheduled';
            break;
        case 'seasonal-contract':
            $urgency_label = 'Seasonal Contract';
            break;
    }

    $subject = sprintf( '[RVA Snow Removal] %s Quote Request - %s', $urgency_label, $data['quoteId'] );

    $services_list = implode( ', ', $data['services'] );

    $message = "New quote request received!\n\n";
    $message .= "Quote ID: {$data['quoteId']}\n";
    $message .= "Urgency: {$urgency_label}\n\n";
    $message .= "--- CONTACT INFO ---\n";
    $message .= "Name: {$data['name']}\n";
    $message .= "Email: {$data['email']}\n";
    $message .= "Phone: {$data['phone']}\n";
    $message .= "Preferred Contact: {$data['preferredContact']}\n\n";
    $message .= "--- PROPERTY INFO ---\n";
    $message .= "Address: {$data['propertyAddress']}\n";
    $message .= "Type: {$data['propertyType']}\n";
    $message .= "Services Requested: {$services_list}\n\n";
    $message .= "--- MESSAGE ---\n";
    $message .= "{$data['message']}\n\n";
    $message .= "---\nSubmitted from: " . home_url() . "\n";
    $message .= "Time: " . current_time( 'mysql' ) . "\n";

    $headers = array(
        'Content-Type: text/plain; charset=UTF-8',
        'From: RVA Snow Removal <' . $admin_email . '>',
        'Reply-To: ' . $data['name'] . ' <' . $data['email'] . '>',
    );

    // Mark emergency requests with high priority
    if ( $data['urgency'] === 'emergency' ) {
        $headers[] = 'X-Priority: 1';
        $headers[] = 'X-MSMail-Priority: High';
        $headers[] = 'Importance: High';
    }

    return wp_mail( $to, $subject, $message, $headers );
}
