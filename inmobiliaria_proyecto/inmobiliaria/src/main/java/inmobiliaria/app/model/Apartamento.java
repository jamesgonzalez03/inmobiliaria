package inmobiliaria.app.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@Entity
@Table(name = "APARTAMENTO")
public class Apartamento {

    @Id
    @SequenceGenerator(name = "seq_apartamento", sequenceName = "SEQ_APARTAMENTO", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "seq_apartamento")
    @Column(name = "ID_APARTAMENTO")
    private Long idApartamento;

    @ManyToOne
    @JoinColumn(name = "ID_PROPIETARIO", nullable = false)
    private Propietario propietario;

    @ManyToOne
    @JoinColumn(name = "ID_CIUDAD", nullable = false)
    private Ciudad ciudad;

    @Column(name = "DIRECCION", nullable = false, length = 100)
    private String direccion;

    @Column(name = "DESCRIPCION", length = 200)
    private String descripcion;

    @Column(name = "AREA")
    private Double area;

    @Column(name = "VALOR_ARRIENDO")
    private Double valorArriendo;

    @Column(name = "ESTADO", length = 10)
    private String estado; // LIBRE / OCUPADO

    public Apartamento() {}

    public Long getIdApartamento() { return idApartamento; }
    public void setIdApartamento(Long idApartamento) { this.idApartamento = idApartamento; }
    public Propietario getPropietario() { return propietario; }
    public void setPropietario(Propietario propietario) { this.propietario = propietario; }
    public Ciudad getCiudad() { return ciudad; }
    public void setCiudad(Ciudad ciudad) { this.ciudad = ciudad; }
    public String getDireccion() { return direccion; }
    public void setDireccion(String direccion) { this.direccion = direccion; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public Double getArea() { return area; }
    public void setArea(Double area) { this.area = area; }
    public Double getValorArriendo() { return valorArriendo; }
    public void setValorArriendo(Double valorArriendo) { this.valorArriendo = valorArriendo; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
}
