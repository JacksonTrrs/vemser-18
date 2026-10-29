package exercicio03.entities;

public abstract class Personagem {
    private String nome;
    private double vida = 100;
    private int nivel = 1;
    private boolean estaVivo = true;

    public Personagem() {
    }

    public Personagem(String nome) {
        this.nome = nome;
    }

    public abstract void atacar(Personagem personagem);

    public abstract void receberDano(double dano);

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public double getVida() {
        return vida;
    }

    public void setVida(double vida) {
        this.vida = vida;
    }

    public int getNivel() {
        return nivel;
    }

    public void setNivel(int nivel) {
        this.nivel = nivel;
    }

    public boolean isEstaVivo() {
        return estaVivo;
    }

    public void setEstaVivo(boolean estaVivo) {
        this.estaVivo = estaVivo;
    }
}
