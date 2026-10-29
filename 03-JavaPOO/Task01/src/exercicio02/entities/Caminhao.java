package exercicio02.entities;

public class Caminhao extends Veiculo {
    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao() {
    }

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    @Override
    public double calcularImposto() {
        double percentualImposto = 0.10;
        if (this.capacidadeCargaToneladas > 10.0) {
            percentualImposto += 0.02;
        }
        if (this.quantidadeEixos > 2) {
            percentualImposto += (this.quantidadeEixos - 2) * 0.01; // eixos de 2 à 9 dependendo do caminhao
        }
        return getPrecoBase() * percentualImposto;
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public void setCapacidadeCargaToneladas(double capacidadeCargaToneladas) {
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    public void setQuantidadeEixos(int quantidadeEixos) {
        this.quantidadeEixos = quantidadeEixos;
    }
}
