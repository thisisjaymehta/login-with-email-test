import { httpClient } from "@wix/essentials";
import { applySessionToken } from "@wix/authentication";

class MyElement extends HTMLElement {
  static get observedAttributes() {
    return ["display-name"];
  }

  private _boundHandleSubmit: (e: Event) => void;

  constructor() {
    super();
    this._boundHandleSubmit = this._handleSubmit.bind(this);
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  private async _handleSubmit(e: Event) {
    e.preventDefault();
    const input = this.querySelector<HTMLInputElement>("#sign-in-email");
    const statusEl = this.querySelector<HTMLElement>("#sign-in-status");
    const submitBtn = this.querySelector<HTMLButtonElement>("#sign-in-submit");
    const email = input?.value?.trim();

    if (!email) {
      if (statusEl) statusEl.textContent = "Please enter an email address.";
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (statusEl) {
      statusEl.textContent = "Signing in…";
      statusEl.style.color = "#555";
    }

    try {
      const res = await httpClient.fetchWithAuth(
        `${new URL(import.meta.url).origin}/api/signOn`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        },
      );
      const data = await res.json();
      const sessionToken = data.token;
      if (!sessionToken) throw new Error("No session token received.");
      await applySessionToken(sessionToken);
      if (statusEl) {
        statusEl.textContent = "Session established successfully.";
        statusEl.style.color = "#2d7a2d";
      }
    } catch (error) {
      console.error("Failed to sign in:", error);
      if (statusEl) {
        statusEl.textContent = `Error: ${(error as Error).message}`;
        statusEl.style.color = "#c0392b";
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  }

  private _attachListeners() {
    const form = this.querySelector<HTMLFormElement>("#sign-in-form");
    if (form) {
      form.removeEventListener("submit", this._boundHandleSubmit);
      form.addEventListener("submit", this._boundHandleSubmit);
    }
  }

  render() {
    const displayName = this.getAttribute("display-name") || "Sign In";
    const escapedName = displayName
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    this.innerHTML = `
      <div style="font-size: 16px; padding: 16px; border: 1px solid #ccc; border-radius: 8px; margin: 16px;">
        <h2 style="margin-top: 0;">${escapedName}</h2>
        <hr />
        <form id="sign-in-form">
          <div style="margin-bottom: 12px;">
            <label for="sign-in-email" style="display: block; margin-bottom: 4px; font-weight: 500;">Email</label>
            <input
              id="sign-in-email"
              type="email"
              placeholder="Enter your email"
              style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px; box-sizing: border-box;"
            />
          </div>
          <button
            id="sign-in-submit"
            type="submit"
            style="padding: 8px 20px; background: #116dff; color: #fff; border: none; border-radius: 4px; font-size: 14px; cursor: pointer;"
          >
            Sign In
          </button>
        </form>
        <p id="sign-in-status" style="margin-top: 12px; min-height: 1.2em;"></p>
      </div>
    `;

    this._attachListeners();
  }
}

export default MyElement;
