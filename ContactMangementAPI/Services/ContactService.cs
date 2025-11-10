using ContactManagementAPI.Models;
using ContactManagementAPI.Repositories;

namespace ContactManagementAPI.Services
{
    public class ContactService : IContactService
    {
        private readonly IContactRepository _repo;
        public ContactService(IContactRepository repo)
        {
            _repo = repo;
        }

        public Task<int> CreateAsync(Contact contact) => _repo.CreateAsync(contact);

        public Task<bool> DeleteAsync(int id) => _repo.DeleteAsync(id);

        public Task<IEnumerable<Contact>> GetAllAsync() => _repo.GetAllAsync();

        public Task<Contact?> GetByIdAsync(int id) => _repo.GetByIdAsync(id);

        public Task<bool> UpdateAsync(Contact contact) => _repo.UpdateAsync(contact);
    }
}
