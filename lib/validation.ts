/**
 * Input Validation
 * Ensures data meets requirements before prediction
 */

interface ValidationResult {
  valid: boolean
  error?: string
}

export function validateInput(data: any): ValidationResult {
  // Check if data exists
  if (data === undefined || data === null) {
    return {
      valid: false,
      error: "Input data is required",
    }
  }

  // If string, check length
  if (typeof data === "string") {
    if (data.trim().length === 0) {
      return {
        valid: false,
        error: "Input data cannot be empty",
      }
    }

    if (data.length > 10000) {
      return {
        valid: false,
        error: "Input data exceeds maximum length (10000 characters)",
      }
    }

    return { valid: true }
  }

  // If object, validate structure
  if (typeof data === "object" && data !== null) {
    const keys = Object.keys(data)
    if (keys.length === 0) {
      return {
        valid: false,
        error: "Input object cannot be empty",
      }
    }

    return { valid: true }
  }

  return {
    valid: false,
    error: "Input must be a string or object",
  }
}

/**
 * Sanitize input data to prevent injection attacks
 */
export function sanitizeInput(data: string): string {
  return data
    .replace(/[<>]/g, "") // Remove angle brackets
    .substring(0, 10000) // Limit length
}

/**
 * Validate model configuration
 */
export function validateModelConfig(config: Record<string, any>): ValidationResult {
  const requiredFields = ["modelType", "version", "inputShape"]

  for (const field of requiredFields) {
    if (!(field in config)) {
      return {
        valid: false,
        error: `Missing required field: ${field}`,
      }
    }
  }

  return { valid: true }
}
