class BadgeGenerator {
    constructor() {
        this.badges = [
            { label: "Rejected by", logo: "Y", text: "Combinator", logoColor: "#f0652a" },
            { label: "Ghosted by", logo: "Y", text: "Combinator", logoColor: "#f0652a" },
            { label: "Ignored by", logo: "Y", text: "Combinator", logoColor: "#f0652a" },
            { label: "Blocked by", logo: "Y", text: "Combinator", logoColor: "#f0652a" },
            { label: "! Applied to", logo: "Y", text: "Combinator", logoColor: "#f0652a" },
            { label: "Laughed at by", logo: "Y", text: "Combinator", logoColor: "#f0652a" },
            { label: "Politely declined by", logo: "Y", text: "Combinator", logoColor: "#f0652a" },
            { label: "Not good enough for", logo: "Y", text: "Combinator", logoColor: "#f0652a" },
            { label: "Too broke for", logo: "Y", text: "Combinator", logoColor: "#f0652a" }
        ];
    }

    init() {
        this.handleURLParams();
        this.generateBadgeGallery();
        this.generateBadgeList();
    }

    handleURLParams() {
        const urlParams = new URLSearchParams(window.location.search);
        const badgeIndex = urlParams.get('badge');
        const lightMode = urlParams.get('light') === 'true';

        if (badgeIndex !== null) {
            this.showSingleBadge(parseInt(badgeIndex), lightMode);
        }
    }

    showSingleBadge(badgeIndex, lightMode = false) {
        if (badgeIndex >= 0 && badgeIndex < this.badges.length) {
            const badge = this.badges[badgeIndex];
            const svg = this.generateBadgeSVG(badge, lightMode);
            
            // Return only the SVG content
            document.body.innerHTML = svg;
            
            // Set content type for SVG
            const meta = document.createElement('meta');
            meta.setAttribute('http-equiv', 'Content-Type');
            meta.setAttribute('content', 'image/svg+xml');
            document.head.appendChild(meta);
        }
    }

    generateBadgeGallery() {
        const gallery = document.getElementById('badgeGallery');
        if (!gallery) return;

        gallery.innerHTML = this.badges.map((badge, index) => `
            <div class="badge-item">
                <a href="badge.html?badge=${index}">
                    ${this.generateBadgeSVG(badge, false)}
                    <h3>${badge.label} Y Combinator</h3>
                    <p>Click to use: badge.html?badge=${index}</p>
                </a>
            </div>
        `).join('');
    }

    generateBadgeList() {
        const badgeList = document.getElementById('badgeList');
        if (!badgeList) return;

        badgeList.innerHTML = this.badges.map((badge, index) => 
            `<li><code>badge.html?badge=${index}</code> - ${badge.label} Y Combinator</li>`
        ).join('');
    }

    generateBadgeSVG(badge, isLightMode = false) {
        // Light mode colors
        const bgColor = isLightMode ? "#fff" : "#111";
        const textColor = isLightMode ? "#000" : "#fff";
        const borderColor = isLightMode ? "#ddd" : "#333";

        // Dynamic width calculation based on text length
        const referenceText = "Rejected by Y Combinator";
        const referenceWidth = 195;
        const currentText = `${badge.label} Y ${badge.text}`;
        
        // Calculate width based on text length ratio
        const textLengthRatio = currentText.length / referenceText.length;
        const calculatedWidth = Math.max(150, Math.round(referenceWidth * textLengthRatio));
        
        // Better positioning calculation
        const labelTextWidth = badge.label.length * 7.5;
        const logoX = Math.max(90, labelTextWidth + 5);
        const logoTextX = logoX + 9;
        const finalTextX = logoX + 25;
        
        const width = calculatedWidth;
        const height = 30;

        return `
            <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" role="img">
                <rect width="${width}" height="${height}" rx="16" fill="${bgColor}" stroke="${borderColor}" stroke-width="1"/>
                <text x="15" y="20" font-size="13" fill="${textColor}" font-family="sans-serif">${badge.label}</text>
                <rect x="${logoX}" y="6" width="18" height="18" rx="3" fill="${badge.logoColor}"/>
                <text x="${logoTextX}" y="19" font-size="12" text-anchor="middle" fill="${textColor}" font-family="sans-serif">${badge.logo}</text>
                <text x="${finalTextX}" y="20" font-size="13" fill="${textColor}" font-family="sans-serif">${badge.text}</text>
            </svg>
        `;
    }
}
