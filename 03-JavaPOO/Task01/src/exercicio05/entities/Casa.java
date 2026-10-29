package exercicio05.entities;

public class Casa extends Imovel {
    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa() {
    }

    public Casa(String endereco, double areaTotal, double valorBaseAluguel, double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao() {
        double valorTotal = super.calcularValorTotalLocacao();
        if (possuiPiscina) {
            valorTotal += 200; // Adiciona um valor fixo para casas com piscina
        }
        return valorTotal;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    public void setTamanhoQuintal(double tamanhoQuintal) {
        this.tamanhoQuintal = tamanhoQuintal;
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }

    public void setPossuiPiscina(boolean possuiPiscina) {
        this.possuiPiscina = possuiPiscina;
    }
}
