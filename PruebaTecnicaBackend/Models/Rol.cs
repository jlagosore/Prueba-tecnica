using System.Text.Json.Serialization;

namespace PruebaTecnicaBackend.Models
{
    public class Rol
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;


        [JsonIgnore] 
        public List<Usuario> Usuarios { get; set; } = new List<Usuario>();
    }
}