class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background-color: #2d3748;
                    color: #ffffff;
                    padding: 2rem 1rem;
                    text-align: center;
                }
                .footer-content {
                    max-width: 1200px;
                    margin: 0 auto;
                }
                .footer-links {
                    display: flex;
                    justify-content: center;
                    gap: 1.5rem;
                    margin-bottom: 1rem;
                }
                .footer-links a {
                    color: #a0aec0;
                    text-decoration: none;
                    transition: color 0.2s;
                }
                .footer-links a:hover {
                    color: #ffffff;
                }
                .copyright {
                    color: #718096;
                    font-size: 0.875rem;
                }
            </style>
            <footer>
                <div class="footer-content">
                    <div class="footer-links">
                        <a href="/">Home</a>
                        <a href="#submit-story">Share Your Story</a>
                        <a href="mailto:contact@techforgood.org">Contact</a>
                    </div>
                    <p class="copyright">© ${new Date().getFullYear()} TechForGood Tales. All rights reserved.</p>
                </div>
            </footer>
        `;
    }
}
customElements.define('custom-footer', CustomFooter);