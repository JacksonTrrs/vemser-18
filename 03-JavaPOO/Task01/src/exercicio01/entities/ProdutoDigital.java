package exercicio01.entities;

public class ProdutoDigital extends Produto {
    private double tamanhoArquivoMB;

    public ProdutoDigital() {
    }

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + (getTamanhoArquivoMB() * 0.1);
    }

    public void setTamanhoArquivoMB(double tamanhoArquivoMB) {
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    @Override
    public String toString() {
        return "ProdutoDigital{" + getNome() + "tamanhoArquivoMB=" + tamanhoArquivoMB +
                '}';
    }
}