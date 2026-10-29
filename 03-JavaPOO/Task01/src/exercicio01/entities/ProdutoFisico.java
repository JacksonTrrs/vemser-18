package exercicio01.entities;

public class ProdutoFisico extends Produto {
    private double peso;
    private double taxaFrete;

    public ProdutoFisico() {
    }

    public ProdutoFisico(String nome, double precoBase, double peso, double taxaFrete) {
        super(nome, precoBase);
        this.peso = peso;
        this.taxaFrete = taxaFrete;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + (getPeso() * getTaxaFrete());
    }

    public void setPeso(double peso) {
        this.peso = peso;
    }

    public void setTaxaFrete(double taxaFrete) {
        this.taxaFrete = taxaFrete;
    }

    public double getPeso() {
        return peso;
    }

    public double getTaxaFrete() {
        return taxaFrete;
    }

    @Override
    public String toString() {
        return "ProdutoFisico{" +
                "peso=" + peso +
                ", taxaFrete=" + taxaFrete +
                '}';
    }
}
