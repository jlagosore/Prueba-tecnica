namespace PruebaTecnicaBackend.Models
{
    public class Variable
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Valor { get; set; } = string.Empty;
        public string Tipo { get; set; } = string.Empty;
    }
}