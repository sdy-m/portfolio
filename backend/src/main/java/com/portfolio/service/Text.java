package com.portfolio.service;

import java.util.List;

/** Small normalisation helpers for admin input. */
final class Text {

    private Text() {
    }

    static String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    static String trim(String value) {
        return value.trim();
    }

    static List<String> trimAll(List<String> values) {
        return values.stream().map(String::trim).toList();
    }
}
