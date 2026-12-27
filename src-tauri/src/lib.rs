use serde_json::{json, Value};

#[tauri::command]
async fn proxy_chat(endpoint: String, api_key: String, body: Value) -> Result<Value, String> {
    let url = reqwest::Url::parse(&endpoint).map_err(|error| error.to_string())?;
    if !matches!(url.scheme(), "https" | "http") {
        return Err("Only HTTP and HTTPS endpoints are supported.".into());
    }

    let response = reqwest::Client::new()
        .post(url)
        .bearer_auth(api_key)
        .json(&body)
        .send()
        .await
        .map_err(|error| error.to_string())?;
    let status = response.status().as_u16();
    let data = response
        .json::<Value>()
        .await
        .map_err(|error| error.to_string())?;

    Ok(json!({ "status": status, "data": data }))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let mut context = tauri::generate_context!();
    let data_dir = std::env::var("TESSO_DATA_DIR")
        .or_else(|_| std::env::var("NEWSWRITER_DATA_DIR"));
    if let Ok(data_dir) = data_dir {
        context.config_mut().app.app_directories_override =
            Some(tauri::utils::config::AppDirectoriesOverride::Root(
                data_dir.into(),
            ));
    }

    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![proxy_chat])
        .run(context)
        .expect("error while running TESSO");
}
