package inmobiliaria.app.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import inmobiliaria.app.model.Apartamento;
import inmobiliaria.app.repository.ApartamentoRepository;

@RestController
@RequestMapping("/api/apartamentos")
@CrossOrigin(origins = "*")
public class ApartamentoController {

    private final ApartamentoRepository repo;
    public ApartamentoController(ApartamentoRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Apartamento> listar() { return repo.findAll(); }

    @GetMapping("/por-estado/{estado}")
    public List<Apartamento> porEstado(@PathVariable String estado) {
        return repo.findByEstado(estado.toUpperCase());
    }

    @GetMapping("/{id}")
    public Apartamento buscar(@PathVariable Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("No encontrado"));
    }

    @PostMapping
    public Apartamento crear(@RequestBody Apartamento a) { return repo.save(a); }

    @PutMapping("/{id}")
    public Apartamento editar(@PathVariable Long id, @RequestBody Apartamento a) {
        return repo.findById(id).map(ap -> {
            ap.setPropietario(a.getPropietario());
            ap.setCiudad(a.getCiudad());
            ap.setDireccion(a.getDireccion());
            ap.setDescripcion(a.getDescripcion());
            ap.setArea(a.getArea());
            ap.setValorArriendo(a.getValorArriendo());
            ap.setEstado(a.getEstado());
            return repo.save(ap);
        }).orElseThrow(() -> new RuntimeException("No encontrado"));
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) { repo.deleteById(id); }
}
