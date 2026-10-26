package com.portfolio.dto;

/** Shared validation patterns for admin payloads. */
final class UrlPatterns {

    /** Empty, an absolute http(s) URL, or a relative path; rejects other schemes such as javascript:. */
    static final String HTTP_OR_RELATIVE = "^(https?://\\S+|[^:\\s]+)?$";

    private UrlPatterns() {
    }
}
