using Microsoft.AspNetCore.Mvc;
using ContactManagementAPI.Models;
using ContactManagementAPI.Services;
using Microsoft.AspNetCore.Authorization;

namespace ContactManagementAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class ContactsController : ControllerBase
    {
        private readonly IContactService _service;
        private readonly ILogger<ContactsController> _logger;

        public ContactsController(IContactService service, ILogger<ContactsController> logger)
        {
            _service = service;
            _logger = logger;
        }


        [HttpGet("GetAll")]
        [AllowAnonymous]
        public async Task<IActionResult> GetAll()
        {
            var list = await _service.GetAllAsync();
            return Ok(list);
        }

        [HttpGet("Get{id:int}")]
        public async Task<IActionResult> Get(int id)
        {
            var item = await _service.GetByIdAsync(id);
            if (item == null) return NotFound();
            return Ok(item);
        }
        [AllowAnonymous]
        [HttpPost("Save")]
        [Authorize]
        public async Task<IActionResult> Create([FromBody] Contact contact)
        {
            var id = await _service.CreateAsync(contact);
            contact.Id = id;
            return CreatedAtAction(nameof(Get), new { id }, contact);
        }

        [HttpPut("Update{id:int}")]
        [Authorize]
        [AllowAnonymous]
        public async Task<IActionResult> Update(int id, [FromBody] Contact contact)
        {
            if (id != contact.Id) return BadRequest();
            var ok = await _service.UpdateAsync(contact);
            if (!ok) return NotFound();
            return NoContent();
        }

        [HttpDelete("Delete{id:int}")]
        [Authorize]
        [AllowAnonymous]
        public async Task<IActionResult> Delete(int id)
        {
            var ok = await _service.DeleteAsync(id);
            if (!ok) return NotFound();
            return NoContent();
        }
    }
}
