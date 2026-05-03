/**
 * MaxRay UI Auto-Filler (V2 - Fixed for React)
 * Copy and paste this into your browser console while on the /assessment page.
 * It will automatically fill all steps and submit.
 */

(async () => {
  const details = {
    name: "Afaan Shah (Test)", // "(Test)" in name triggers email skip in backend
    email: "afaanshah96@gmail.com",
    phone: "7006570578"
  };

  console.log("🛠️ Starting UI Auto-Fill V2...");

  // Helper to click buttons by text
  const clickButton = (text) => {
    const btns = Array.from(document.querySelectorAll('button'));
    const btn = btns.find(b => b.innerText.toLowerCase().includes(text.toLowerCase()));
    if (btn) {
      console.log(`- Clicking: ${text}`);
      btn.click();
      return true;
    }
    return false;
  };

  // Helper to find and fill inputs (React-safe)
  const fillInput = (placeholder, value) => {
    const inputs = Array.from(document.querySelectorAll('input'));
    const input = inputs.find(i => i.placeholder.toLowerCase().includes(placeholder.toLowerCase()));
    
    if (input) {
      console.log(`- Filling: ${placeholder} with ${value}`);
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
      nativeInputValueSetter.call(input, value);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }
    return false;
  };

  // Step 0: Quick Form
  fillInput("full name", details.name);
  fillInput("you@example.com", details.email);
  fillInput("98XXXXXXXX", details.phone);
  clickButton("Class 12");
  clickButton("PCM");
  clickButton("Study Abroad");
  
  await new Promise(r => setTimeout(r, 1000));
  clickButton("Continue");

  // Step 1: Academics
  await new Promise(r => setTimeout(r, 1500));
  fillInput("10th marks", "94%");
  fillInput("12th marks", "91%");
  clickButton("Physics");
  clickButton("Chemistry");
  clickButton("Mathematics");
  clickButton("Continue");

  // Step 2: Career
  await new Promise(r => setTimeout(r, 1500));
  clickButton("Software Engineering");
  clickButton("AI & Data Science");
  clickButton("Self Preparation");
  clickButton("Continue");

  // Step 3: Preferences
  await new Promise(r => setTimeout(r, 1500));
  clickButton("USA");
  clickButton("Germany");
  clickButton("20L - 40L");
  clickButton("Continue");

  // Step 4: Behavioural
  await new Promise(r => setTimeout(r, 1500));
  clickButton("8+ Hours");
  clickButton("Moderate");
  clickButton("Immediate");
  
  console.log("✅ All steps filled. Submitting now...");
  await new Promise(r => setTimeout(r, 500));
  clickButton("Get My Career Roadmap");

})();
