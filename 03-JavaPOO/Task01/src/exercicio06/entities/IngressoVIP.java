package exercicio06.entities;

public class IngressoVIP extends Ingresso {
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVIP() {
    }

    public IngressoVIP(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    @Override
    public double calcularPrecoFinal() {
        return super.calcularPrecoFinal() + valorCamarote + (temOpenBar ? 50 : 0);
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public void setValorCamarote(double valorCamarote) {
        this.valorCamarote = valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }

    public void setTemOpenBar(boolean temOpenBar) {
        this.temOpenBar = temOpenBar;
    }
}
