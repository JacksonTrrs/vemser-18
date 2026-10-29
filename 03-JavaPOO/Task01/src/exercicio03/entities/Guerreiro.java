package exercicio03.entities;

public class Guerreiro extends Personagem {
    private double armadura = 100;

    public Guerreiro() {
    }

    @Override
    public void atacar(Personagem personagem) {
        personagem.receberDano(25);
    }

    public Guerreiro(String nome) {
        super(nome);
    }

    @Override
    public void receberDano(double dano) {
        double metade = dano / 2;

        if (armadura >= metade) {
            armadura -= metade;
            dano = metade;
        } else {
            dano = dano - armadura;
            armadura = 0;
        }
        setVida(getVida() - dano);
        if (getVida() <= 0) {
            setVida(0);
            setEstaVivo(false);
        }
    }

    public double getArmadura() {
        return armadura;
    }

    public void setArmadura(double armadura) {
        this.armadura = armadura;
    }
}
