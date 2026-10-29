package exercicio01.entities;

public class ProdutoPromocional extends Produto {

    public ProdutoPromocional() {
    }

    public ProdutoPromocional(String nome, double precoBase) {
        super(nome, precoBase);
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() * 0.85;
    }
}