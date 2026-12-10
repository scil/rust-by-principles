// A small model of how Axum turns handler results into HTTP responses.
// Axum's real trait is `axum::response::IntoResponse`. This version has
// no dependencies, so it runs in the Rust Playground.

#[derive(Debug, PartialEq)]
pub struct Response {
    pub status: u16,
    pub body: String,
}

pub trait IntoResponse {
    fn into_response(self) -> Response;
}

impl IntoResponse for &str {
    fn into_response(self) -> Response {
        Response { status: 200, body: self.to_string() }
    }
}

impl IntoResponse for (u16, &str) {
    fn into_response(self) -> Response {
        Response { status: self.0, body: self.1.to_string() }
    }
}

impl<T: IntoResponse, E: IntoResponse> IntoResponse for Result<T, E> {
    fn into_response(self) -> Response {
        match self {
            Ok(v) => v.into_response(),
            Err(e) => e.into_response(),
        }
    }
}

// Your own type joins the open set. Axum's code does not change.
pub struct RateLimited {
    pub retry_after_secs: u32,
}

impl IntoResponse for RateLimited {
    fn into_response(self) -> Response {
        Response { status: 429, body: format!("slow down, retry in {}s", self.retry_after_secs) }
    }
}

fn handler(requests_this_minute: u32) -> Result<&'static str, RateLimited> {
    if requests_this_minute > 60 {
        Err(RateLimited { retry_after_secs: 30 })
    } else {
        Ok("hello")
    }
}

fn main() {
    println!("{:?}", handler(3).into_response());
    println!("{:?}", handler(99).into_response());
    println!("{:?}", (404, "not found").into_response());
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn errors_become_429() {
        assert_eq!(handler(99).into_response().status, 429);
    }
}
