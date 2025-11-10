using Dapper;
using System.Data;
using ContactManagementAPI.Models;

namespace ContactManagementAPI.Repositories
{
    public class ContactRepository : IContactRepository
    {
        private readonly IDbConnection _db;
        public ContactRepository(IDbConnection db)
        {
            _db = db;
        }

        public async Task<int> CreateAsync(Contact contact)
        {
            var sql = @"
INSERT INTO Contacts (FirstName, LastName, Email, PhoneNumber, Address, City, State, Country, PostalCode)
VALUES (@FirstName, @LastName, @Email, @PhoneNumber, @Address, @City, @State, @Country, @PostalCode);
SELECT CAST(SCOPE_IDENTITY() as int);
";
            var id = await _db.ExecuteScalarAsync<int>(sql, contact);
            return id;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var sql = "DELETE FROM Contacts WHERE Id = @Id";
            var rows = await _db.ExecuteAsync(sql, new { Id = id });
            return rows > 0;
        }

        public async Task<IEnumerable<Contact>> GetAllAsync()
        {
            var sql = "SELECT * FROM Contacts ORDER BY Id DESC";
            var list = await _db.QueryAsync<Contact>(sql);
            return list;
        }

        public async Task<Contact?> GetByIdAsync(int id)
        {
            var sql = "SELECT * FROM Contacts WHERE Id = @Id";
            var contact = await _db.QueryFirstOrDefaultAsync<Contact>(sql, new { Id = id });
            return contact;
        }

        public async Task<bool> UpdateAsync(Contact contact)
        {
            var sql = @"
UPDATE Contacts SET
    FirstName = @FirstName,
    LastName = @LastName,
    Email = @Email,
    PhoneNumber = @PhoneNumber,
    Address = @Address,
    City = @City,
    State = @State,
    Country = @Country,
    PostalCode = @PostalCode
WHERE Id = @Id
";
            var rows = await _db.ExecuteAsync(sql, contact);
            return rows > 0;
        }
    }
}
