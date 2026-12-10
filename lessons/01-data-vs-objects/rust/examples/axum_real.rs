// The same idea with the real Axum crate. It needs crates.io, so it runs
// locally: `cargo run --example axum_real` or `cargo test --example axum_real`.
// The request goes straight to the router, with no network socket.

use axum::{
    Router,
    body::Body,
    http::{Request, StatusCode},
    response::{IntoResponse, Response},
    routing::get,
};
use tower::ServiceExt;

struct RateLimited {
    retry_after_secs: u32,
}

impl IntoResponse for RateLimited {
    fn into_response(self) -> Response {
        let body = format!("slow down, retry in {}s", self.retry_after_secs);
        (StatusCode::TOO_MANY_REQUESTS, body).into_response()
    }
}

async fn hello() -> Result<&'static str, RateLimited> {
    Err(RateLimited { retry_after_secs: 30 })
}

fn app() -> Router {
    Router::new().route("/", get(hello))
}

async fn call(app: Router) -> (StatusCode, String) {
    let res = app.oneshot(Request::get("/").body(Body::empty()).unwrap()).await.unwrap();
    let status = res.status();
    let bytes = http_body_util::BodyExt::collect(res.into_body()).await.unwrap().to_bytes();
    (status, String::from_utf8_lossy(&bytes).into_owned())
}

#[tokio::main]
async fn main() {
    let (status, body) = call(app()).await;
    println!("{status} {body}");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn rate_limited_is_429() {
        let (status, body) = call(app()).await;
        assert_eq!(status, StatusCode::TOO_MANY_REQUESTS);
        assert_eq!(body, "slow down, retry in 30s");
    }
}
