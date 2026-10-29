package exercicio03.entities;

public class Mago extends Personagem {
    private int mana = 100;

    public Mago() {
    }

    public Mago(String nome) {
        super(nome);
    }

    @Override
    public void atacar(Personagem personagem) {
        if (mana >= 20) {
            personagem.receberDano(30);
            mana -= 20;
        } else {
            personagem.receberDano(20);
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

    public int getMana() {
        return mana;
    }

    public void setMana(int mana) {
        this.mana = mana;
    }
}
