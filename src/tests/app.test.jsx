import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, test, expect } from "vitest";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";
import { FavoritesProvider } from "../context/FavoritesContext";
import { ThemeProvider } from "../context/ThemeContext";
import AppRoutes from "../routes/AppRoutes";

function renderApp(initialRoute = "/") {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <ThemeProvider>
        <AuthProvider>
          <FavoritesProvider>
            <CartProvider>
              <AppRoutes />
            </CartProvider>
          </FavoritesProvider>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe("CinemaApp Integration Tests", () => {
  test("redirects unauthenticated user from /profile to /login", () => {
    renderApp("/profile");
    expect(screen.getByText(/Вход в CinemaApp/i)).toBeTruthy();
  });

  test("renders 404 page on unknown route", () => {
    renderApp("/unknown-page-404");
    expect(screen.getByText(/404/i)).toBeTruthy();
  });

  test("allows user to login and access profile", () => {
    renderApp("/login");
    const emailInput = screen.getByPlaceholderText(/viewer@cinema.kz/i);
    const passInput = screen.getByPlaceholderText(/••••••/i);

    fireEvent.change(emailInput, { target: { value: "test@cinema.kz" } });
    fireEvent.change(passInput, { target: { value: "123456" } });
    fireEvent.click(screen.getByRole("button", { name: /Войти/i }));

    expect(screen.getByText(/Личный кабинет/i)).toBeTruthy();
  });
});