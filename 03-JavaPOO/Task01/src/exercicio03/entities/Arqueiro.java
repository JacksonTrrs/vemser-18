package exercicio03.entities;

public class Arqueiro extends Personagem {

    public Arqueiro() {
    }

    public Arqueiro(String nome) {
        super(nome);
    }

    @Override
    public void atacar(Personagem personagem) {
        double danoBase = 15;
        double chance = Math.random(); // entre 0.0 e 1.0

        if (chance <= 0.30) {
            personagem.receberDano(danoBase * 2);
        } else {
            personagem.receberDano(danoBase);
        }
    }

    @Override
    public void receberDano(double dano) {
        setVida(getVida() - dano);
        if (getVida() <= 0) {
            setVida(0);
            setEstaVivo(false);
        }
    }
}
