"use client";

import { useEffect } from "react";

function ScrollToTop() {

  useEffect(() => {

    window.history.scrollRestoration = "manual";

    window.scrollTo(0, 0);

  }, []);

  return null;
}

export default ScrollToTop;