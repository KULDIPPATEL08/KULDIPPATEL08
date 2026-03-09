using AttendanceApi.DTOs;
using AttendanceApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace AttendanceApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController(JwtTokenService tokenService) : ControllerBase
{
    [HttpPost("login")]
    public IActionResult Login(LoginRequest request)
    {
        if (request.Username != "admin" || request.Password != "admin123")
        {
            return Unauthorized(new { message = "Invalid credentials" });
        }

        var token = tokenService.GenerateToken(request.Username);
        return Ok(new { token, username = request.Username });
    }
}
