(function () {
  "use strict";

  var STORAGE_KEY = "chatWidgetSettings";

  function init() {
    var form = document.getElementById("settings-form");
    var botNameInput = document.getElementById("bot-name");
    var welcomeInput = document.getElementById("welcome-message");
    var botNameError = document.getElementById("bot-name-error");
    var welcomeError = document.getElementById("welcome-message-error");
    var welcomeCount = document.getElementById("welcome-count");
    var saveBtn = document.getElementById("save-btn");
    var resetBtn = document.getElementById("reset-btn");
    var formStatus = document.getElementById("form-status");

    var previewBubble = document.getElementById("preview-bubble");
    var previewLauncher = document.getElementById("preview-launcher");
    var previewBotName = document.getElementById("preview-bot-name");
    var previewWelcome = document.getElementById("preview-welcome");

    var WELCOME_MAX = 200;

    var touched = {
      botName: false,
      welcomeMessage: false
    };

    function validateBotName() {
      var value = botNameInput.value.trim();

      if (!value) {
        return { valid: false, message: "Bot name is required." };
      }

      if (value.length < 3) {
        return { valid: false, message: "Bot name must be at least 3 characters." };
      }

      return { valid: true, message: "" };
    }

    function validateWelcomeMessage() {
      var value = welcomeInput.value.trim();

      if (!value) {
        return { valid: false, message: "Welcome message is required." };
      }

      if (value.length < 10) {
        return { valid: false, message: "Welcome message must be at least 10 characters." };
      }

      return { valid: true, message: "" };
    }

    function showValidation() {
      var botResult = validateBotName();
      var welcomeResult = validateWelcomeMessage();

      botNameError.textContent =
        touched.botName && !botResult.valid ? botResult.message : "";

      welcomeError.textContent =
        touched.welcomeMessage && !welcomeResult.valid ? welcomeResult.message : "";

      botNameInput.setAttribute(
        "aria-invalid",
        touched.botName && !botResult.valid ? "true" : "false"
      );

      welcomeInput.setAttribute(
        "aria-invalid",
        touched.welcomeMessage && !welcomeResult.valid ? "true" : "false"
      );

      return botResult.valid && welcomeResult.valid;
    }

    function updateSaveButton() {
      var isValid = validateBotName().valid && validateWelcomeMessage().valid;
      saveBtn.disabled = !isValid;
    }

    function updateCharCount() {
      welcomeCount.textContent = welcomeInput.value.length + " / " + WELCOME_MAX;
    }

    function getSelectedRadioValue(name) {
      var checked = form.querySelector('input[name="' + name + '"]:checked');
      return checked ? checked.value : "";
    }

    function resolveTheme(themeValue) {
      if (themeValue === "system") {
        var prefersDark =
          window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: dark)").matches;

        return prefersDark ? "dark" : "light";
      }

      return themeValue;
    }

    function updatePreview() {
      var theme = getSelectedRadioValue("theme") || "light";
      var position = getSelectedRadioValue("position") || "bottom-right";

      previewBotName.textContent = botNameInput.value.trim() || "Bot name";
      previewWelcome.textContent =
        welcomeInput.value.trim() || "Your welcome message will appear here.";

      previewBubble.setAttribute("data-theme", resolveTheme(theme));
      previewBubble.setAttribute("data-position", position);
      previewLauncher.setAttribute("data-position", position);
    }

    function syncOptionStyles() {
      var options = form.querySelectorAll(".option");

      options.forEach(function (option) {
        var input = option.querySelector("input");
        option.classList.toggle("is-checked", input.checked);
      });
    }

    function handleInput() {
      updateCharCount();
      showValidation();
      updateSaveButton();
      updatePreview();
      formStatus.textContent = "";
    }

    botNameInput.addEventListener("input", function () {
      touched.botName = true;
      handleInput();
    });

    welcomeInput.addEventListener("input", function () {
      touched.welcomeMessage = true;
      handleInput();
    });

    botNameInput.addEventListener("blur", function () {
      touched.botName = true;
      showValidation();
    });

    welcomeInput.addEventListener("blur", function () {
      touched.welcomeMessage = true;
      showValidation();
    });

    form.querySelectorAll('input[name="theme"], input[name="position"]').forEach(function (input) {
      input.addEventListener("change", function () {
        syncOptionStyles();
        updatePreview();
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      touched.botName = true;
      touched.welcomeMessage = true;

      var isValid = showValidation();
      updateSaveButton();

      if (!isValid) {
        formStatus.style.color = "var(--danger)";
        formStatus.textContent = "Please fix the highlighted fields before saving.";
        return;
      }

      var data = {
        botName: botNameInput.value.trim(),
        welcomeMessage: welcomeInput.value.trim(),
        theme: getSelectedRadioValue("theme"),
        position: getSelectedRadioValue("position")
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

      formStatus.style.color = "var(--success)";
      formStatus.textContent = "Settings saved successfully.";
    });

    resetBtn.addEventListener("click", function () {
      form.reset();

      touched.botName = false;
      touched.welcomeMessage = false;

      botNameError.textContent = "";
      welcomeError.textContent = "";
      formStatus.textContent = "";

      botNameInput.setAttribute("aria-invalid", "false");
      welcomeInput.setAttribute("aria-invalid", "false");

      updateCharCount();
      updateSaveButton();
      syncOptionStyles();
      updatePreview();
    });

    updateCharCount();
    updateSaveButton();
    syncOptionStyles();
    updatePreview();
  }

  document.addEventListener("DOMContentLoaded", init);
})();