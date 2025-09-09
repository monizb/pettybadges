export default {
    async fetch(request) {
      const url = new URL(request.url);
  
      // Funny sarcastic Y Combinator badges
      const badges = [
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
  
      // Check if we should show all badges (no parameters)
      const hasParams = url.searchParams.toString();
      if (!hasParams) {
        return new Response(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Y Combinator Badges</title>
            <style>
              body { font-family: sans-serif; padding: 20px; background: #f5f5f5; }
              .badge-container { display: flex; flex-wrap: wrap; gap: 20px; margin: 20px 0; }
              .badge-item { text-align: center; }
              .badge-item a { text-decoration: none; color: inherit; }
              .badge-item a:hover { opacity: 0.8; }
              .badge-item img { cursor: pointer; transition: transform 0.2s; }
              .badge-item img:hover { transform: scale(1.05); }
              .badge-item h3 { margin: 10px 0 5px 0; color: #333; }
              .badge-item p { margin: 0; color: #666; font-size: 12px; }
              .usage { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
              .usage h2 { margin-top: 0; }
              .usage code { background: #f0f0f0; padding: 2px 6px; border-radius: 4px; }
            </style>
          </head>
          <body>
            <h1>Y Combinator Badges</h1>
            <div class="badge-container">
              ${badges.map((badge, index) => `
                <div class="badge-item">
                  <a href="?badge=${index}">
                    <img src="?badge=${index}" alt="${badge.label} Y Combinator" />
                    <h3>${badge.label} Y Combinator</h3>
                    <p>Click to use: ?badge=${index}</p>
                  </a>
                </div>
              `).join('')}
            </div>
            <div class="usage">
              <h2>Usage</h2>
              <p><strong>Single badge:</strong> <code>?badge=0</code> (0-${badges.length - 1})</p>
              <p><strong>Light mode:</strong> <code>?light=true</code></p>
              <p><strong>Combined:</strong> <code>?badge=1&light=true</code></p>
              <p><strong>Available badges:</strong></p>
              <ul>
                ${badges.map((badge, index) => `<li><code>?badge=${index}</code> - ${badge.label} Y Combinator</li>`).join('')}
              </ul>
            </div>
          </body>
          </html>
        `, {
          headers: { "content-type": "text/html; charset=utf-8" }
        });
      }

      // Get badge type (0-6) or default to 0
      const badgeIndex = Math.min(parseInt(url.searchParams.get("badge") || "0"), badges.length - 1);
      const badge = badges[badgeIndex];
      
      // Light mode parameter
      const isLightMode = url.searchParams.get("light") === "true";
      const bgColor = isLightMode ? "#fff" : "#111";
      const textColor = isLightMode ? "#000" : "#fff";
      const borderColor = isLightMode ? "#ddd" : "#333";

      // Dynamic width calculation based on text length
      // Reference: "Rejected by Y Combinator" = 195px width
      const referenceText = "Rejected by Y Combinator";
      const referenceWidth = 195;
      const currentText = `${badge.label} Y ${badge.text}`;
      
      // Calculate width based on text length ratio
      const textLengthRatio = currentText.length / referenceText.length;
      const calculatedWidth = Math.max(150, Math.round(referenceWidth * textLengthRatio));
      
      // Better positioning calculation
      // Estimate text width: ~7.5px per character for 13px font
      const labelTextWidth = badge.label.length * 7.5;
      const logoX = Math.max(90, labelTextWidth + -0); // Logo after label + minimal padding
      const logoTextX = logoX + 9; // Center of 18px logo
      const finalTextX = logoX + 25; // After logo + spacing
      
      const width = calculatedWidth;
      const height = 30;
  
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" role="img">
          <rect width="${width}" height="${height}" rx="16" fill="${bgColor}" stroke="${borderColor}" stroke-width="1"/>
          <text x="15" y="20" font-size="13" fill="${textColor}" font-family="sans-serif">${badge.label}</text>
          <rect x="${logoX}" y="6" width="18" height="18" rx="3" fill="${badge.logoColor}"/>
          <text x="${logoTextX}" y="19" font-size="12" text-anchor="middle" fill="${textColor}" font-family="sans-serif">${badge.logo}</text>
          <text x="${finalTextX}" y="20" font-size="13" fill="${textColor}" font-family="sans-serif">${badge.text}</text>
        </svg>
      `;
  
      return new Response(svg, {
        headers: {
          "content-type": "image/svg+xml; charset=utf-8",
          "cache-control": "no-cache",
        },
      });
    },
  };
  