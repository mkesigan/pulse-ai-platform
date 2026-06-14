"use client";

import React from "react";

interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends React.Component<
  {
    children: React.ReactNode;
  },
  State
> {
  state = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return {
      hasError: true,
    };
  }

  componentDidCatch(
    error: Error
  ) {
    console.error(
      error
    );
  }

  render() {
    if (
      this.state.hasError
    ) {
      return (
        <div
          className="
          flex
          items-center
          justify-center
          h-screen
          "
        >
          <div
            className="
            text-center
            "
          >
            <h1 className="text-3xl font-bold">
              Something went wrong
            </h1>

            <button
              onClick={() =>
                window.location.reload()
              }
              className="
              mt-5
              bg-blue-600
              text-white
              px-5
              py-2
              rounded-xl
              "
            >
              Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}