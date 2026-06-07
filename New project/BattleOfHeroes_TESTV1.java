import java.awt.BasicStroke;
import java.awt.BorderLayout;
import java.awt.CardLayout;
import java.awt.Color;
import java.awt.Dimension;
import java.awt.Font;
import java.awt.GradientPaint;
import java.awt.Graphics;
import java.awt.Graphics2D;
import java.awt.GridLayout;
import java.awt.Polygon;
import java.awt.RenderingHints;
import java.awt.event.KeyAdapter;
import java.awt.event.KeyEvent;
import java.awt.geom.Ellipse2D;
import java.awt.geom.RoundRectangle2D;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;
import java.util.prefs.Preferences;

import javax.swing.BorderFactory;
import javax.swing.Box;
import javax.swing.BoxLayout;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JPanel;
import javax.swing.SwingConstants;
import javax.swing.SwingUtilities;
import javax.swing.Timer;
import javax.swing.UIManager;

public class BattleOfHeroes_TESTV1 extends JFrame {
    private static final int WIDTH = 1320;
    private static final int HEIGHT = 820;
    private static final Random RANDOM = new Random();

    private final CardLayout cards = new CardLayout();
    private final JPanel root = new JPanel(cards);
    private final SaveData save = new SaveData();

    private final MenuPanel menuPanel = new MenuPanel();
    private final HeroPanel heroPanel = new HeroPanel();
    private final ShopPanel shopPanel = new ShopPanel();
    private final SetupPanel setupPanel = new SetupPanel();
    private final GamePanel gamePanel = new GamePanel();

    private Mode selectedMode = Mode.SOLO;
    private Difficulty selectedDifficulty = Difficulty.NORMAL;
    private String selectedMap = "Orbital Ring";
    private Hero selectedOpponent = Hero.SARAH;

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            try {
                UIManager.setLookAndFeel(UIManager.getSystemLookAndFeelClassName());
            } catch (Exception ignored) {
            }
            new BattleOfHeroes_TESTV1().setVisible(true);
        });
    }

    public BattleOfHeroes_TESTV1() {
        super("Battle of Heroes: TESTV1");
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setSize(WIDTH, HEIGHT);
        setMinimumSize(new Dimension(1200, 760));
        setLocationRelativeTo(null);

        root.add(menuPanel, "menu");
        root.add(heroPanel, "hero");
        root.add(shopPanel, "shop");
        root.add(setupPanel, "setup");
        root.add(gamePanel, "game");
        add(root);

        refreshAll("La galaxia te espera.");
        showScreen("menu");
    }

    private void showScreen(String screen) {
        cards.show(root, screen);
        root.requestFocusInWindow();
    }

    private void refreshAll(String message) {
        if (message != null) {
            save.shopMessage = message;
        }
        save.ensureSelections();
        menuPanel.refresh();
        heroPanel.refresh();
        shopPanel.refresh();
        setupPanel.refresh();
    }

    enum Mode {
        SOLO("Solo"),
        MULTI("Multijugador"),
        TRAVEL("Viaje Interestelar");

        final String label;

        Mode(String label) {
            this.label = label;
        }
    }

    enum Difficulty {
        EASY("Facil", 12, 6, "G.R.E.Y"),
        NORMAL("Normal", 20, 10, "B.L.A.C.K"),
        HARD("Dificil", 34, 17, "B.L.A.C.K 2.0");

        final String label;
        final int winReward;
        final int losePenalty;
        final String enemyLabel;

        Difficulty(String label, int winReward, int losePenalty, String enemyLabel) {
            this.label = label;
            this.winReward = winReward;
            this.losePenalty = losePenalty;
            this.enemyLabel = enemyLabel;
        }
    }

    enum AttackType {
        MELEE,
        PROJECTILE,
        DASH
    }

    enum Hero {
        JACK("Jack", "Asalto de choque", true, 298, 13, 84, 0.48, 102, AttackType.MELEE, "human"),
        SARAH("Sarah", "Cazadora de plasma", true, 320, 10, 74, 0.34, 96, AttackType.MELEE, "human"),
        RED("R.E.D", "Droide de asalto", true, 260, 11, 0, 0.72, 104, AttackType.PROJECTILE, "robot"),
        LUCAS("Lucas", "Piloto inseparable", true, 286, 10, 0, 0.62, 100, AttackType.PROJECTILE, "human"),
        FAITAN("Faitan", "Ninja de doble filo", true, 332, 14, 96, 0.42, 98, AttackType.DASH, "human"),
        GREY("G.R.E.Y", "Droide de practica", false, 228, 7, 68, 0.80, 90, AttackType.MELEE, "robot"),
        BLACK("B.L.A.C.K", "Droide malvado", false, 272, 11, 88, 0.46, 106, AttackType.MELEE, "robot"),
        BLACK2("B.L.A.C.K 2.0", "Titan de guerra", false, 302, 16, 108, 0.34, 148, AttackType.MELEE, "robot");

        final String display;
        final String title;
        final boolean selectable;
        final int speed;
        final int damage;
        final int reach;
        final double cooldown;
        final int hp;
        final AttackType type;
        final String family;

        Hero(String display, String title, boolean selectable, int speed, int damage, int reach, double cooldown, int hp, AttackType type, String family) {
            this.display = display;
            this.title = title;
            this.selectable = selectable;
            this.speed = speed;
            this.damage = damage;
            this.reach = reach;
            this.cooldown = cooldown;
            this.hp = hp;
            this.type = type;
            this.family = family;
        }

        static Hero fromDifficulty(Difficulty difficulty) {
            if (difficulty == Difficulty.EASY) return GREY;
            if (difficulty == Difficulty.HARD) return BLACK2;
            return BLACK;
        }
    }

    static class Appearance {
        Color outline;
        Color skin;
        Color hair;
        Color primary;
        Color secondary;
        Color accent;
        Color boots;
        Color weapon;
        Color glow;

        Appearance(Color outline, Color skin, Color hair, Color primary, Color secondary, Color accent, Color boots, Color weapon, Color glow) {
            this.outline = outline;
            this.skin = skin;
            this.hair = hair;
            this.primary = primary;
            this.secondary = secondary;
            this.accent = accent;
            this.boots = boots;
            this.weapon = weapon;
            this.glow = glow;
        }
    }

    static class PaletteBook {
        static final Map<Hero, Appearance> BASE = new HashMap<>();
        static final Map<Hero, Map<String, Appearance>> SKINS = new HashMap<>();

        static {
            BASE.put(Hero.JACK, app("#101321", "#f2c59b", "#c23a7b", "#ffffff", "#ef5267", "#69d8ff", "#ffffff", "#ffd76b", "#79e7ff"));
            BASE.put(Hero.SARAH, app("#111323", "#f4c5a1", "#ff5ab6", "#ffffff", "#ff6e8a", "#ffdc6a", "#ffffff", "#dffcff", "#ff7dc4"));
            BASE.put(Hero.RED, app("#101321", "#edf4ff", "#9beaff", "#f3f6ff", "#ff506a", "#ffb055", "#1a2037", "#9bedff", "#7deeff"));
            BASE.put(Hero.LUCAS, app("#111525", "#f2c59b", "#63e59d", "#ffffff", "#41c57c", "#69d8ff", "#ffffff", "#8df3ff", "#69ffe1"));
            BASE.put(Hero.FAITAN, app("#0d1020", "#f3c7a4", "#12213c", "#16223f", "#19d3c4", "#ffffff", "#0d1020", "#dfffff", "#64fff0"));
            BASE.put(Hero.GREY, app("#0f1321", "#f4f7ff", "#9fdfff", "#bfc9db", "#6f7b95", "#eef4ff", "#0d1020", "#dfe9ff", "#dfe9ff"));
            BASE.put(Hero.BLACK, app("#0c0f1e", "#f6f8ff", "#7acfff", "#1a2239", "#3d4b6d", "#f3f7ff", "#090d18", "#dfe6ff", "#7be0ff"));
            BASE.put(Hero.BLACK2, app("#05070f", "#fbfdff", "#8ae7ff", "#0d1324", "#27304b", "#f2f7ff", "#05070f", "#e7f3ff", "#9cf4ff"));
            addSkin(Hero.JACK, "Titan", app("#101321", "#f2c59b", "#0f1733", "#dbeeff", "#4e96ff", "#ffffff", "#ffffff", "#ffd76b", "#7deeff"));
            addSkin(Hero.JACK, "Ember", app("#101321", "#f2c59b", "#72243b", "#fff3d5", "#ff7a57", "#ffd364", "#ffffff", "#ffd76b", "#ffae63"));
            addSkin(Hero.SARAH, "Nova", app("#111323", "#f4c5a1", "#d86fff", "#f5e4ff", "#a15cff", "#fff1a3", "#ffffff", "#dffcff", "#c38cff"));
            addSkin(Hero.SARAH, "Aurora", app("#111323", "#f4c5a1", "#43f4d6", "#ddfff9", "#34ddb9", "#7cf8ff", "#ffffff", "#dffcff", "#7affee"));
            addSkin(Hero.RED, "Moda", app("#101321", "#edf4ff", "#9beaff", "#fff4d8", "#ffc13c", "#ff88b7", "#1a2037", "#9bedff", "#ffcc6f"));
            addSkin(Hero.RED, "Azul", app("#101321", "#edf4ff", "#9beaff", "#dce8ff", "#367fff", "#7ddfff", "#1a2037", "#9bedff", "#7ddfff"));
            addSkin(Hero.LUCAS, "Piloto", app("#111525", "#f2c59b", "#ffe25f", "#fff1a6", "#3a4c94", "#65dcff", "#ffffff", "#8df3ff", "#7edfff"));
            addSkin(Hero.LUCAS, "Cometa", app("#111525", "#f2c59b", "#6fffd2", "#f2ffff", "#1dd1b6", "#8dfff3", "#ffffff", "#8df3ff", "#7ffff2"));
            addSkin(Hero.FAITAN, "Sombra", app("#0d1020", "#f3c7a4", "#12213c", "#0f1428", "#6659ff", "#dbe8ff", "#0d1020", "#dfffff", "#7063ff"));
            addSkin(Hero.FAITAN, "Relampago", app("#0d1020", "#f3c7a4", "#12213c", "#f4feff", "#18d5c5", "#ffef94", "#0d1020", "#dfffff", "#7fffee"));
        }

        static Appearance app(String outline, String skin, String hair, String primary, String secondary, String accent, String boots, String weapon, String glow) {
            return new Appearance(Color.decode(outline), Color.decode(skin), Color.decode(hair), Color.decode(primary),
                Color.decode(secondary), Color.decode(accent), Color.decode(boots), Color.decode(weapon), Color.decode(glow));
        }

        static void addSkin(Hero hero, String skin, Appearance appearance) {
            SKINS.computeIfAbsent(hero, unused -> new LinkedHashMap<>()).put(skin, appearance);
        }

        static Appearance get(Hero hero, String skin) {
            Appearance base = BASE.get(hero);
            if (skin != null && !"Base".equals(skin)) {
                Appearance alt = SKINS.getOrDefault(hero, Map.of()).get(skin);
                if (alt != null) return alt;
            }
            return base;
        }
    }

    static class SaveData {
        private final Preferences prefs = Preferences.userRoot().node("battle_of_heroes_testv1");
        int coins = 0;
        Hero activeHero = Hero.JACK;
        Set<Hero> unlockedHeroes = new HashSet<>(Arrays.asList(Hero.JACK, Hero.SARAH, Hero.RED));
        Set<String> unlockedMaps = new HashSet<>(Arrays.asList("Orbital Ring", "Neon Dock"));
        Map<Hero, Set<String>> unlockedSkins = new HashMap<>();
        Map<Hero, String> selectedSkins = new HashMap<>();
        String shopMessage = "La galaxia esta lista para soltar algo raro.";

        SaveData() {
            for (Hero hero : Hero.values()) {
                unlockedSkins.put(hero, new HashSet<>(List.of("Base")));
                selectedSkins.put(hero, "Base");
            }
            load();
        }

        void load() {
            coins = prefs.getInt("coins", 0);
            try {
                activeHero = Hero.valueOf(prefs.get("activeHero", Hero.JACK.name()));
            } catch (Exception ignored) {
                activeHero = Hero.JACK;
            }
            unlockedHeroes = parseHeroes(prefs.get("heroes", "JACK,SARAH,RED"));
            unlockedMaps = parseStrings(prefs.get("maps", "Orbital Ring,Neon Dock"));
            for (Hero hero : Hero.values()) {
                unlockedSkins.put(hero, parseStrings(prefs.get("skins_" + hero.name(), "Base")));
                selectedSkins.put(hero, prefs.get("selected_" + hero.name(), "Base"));
            }
            ensureSelections();
        }

        void save() {
            prefs.putInt("coins", coins);
            prefs.put("activeHero", activeHero.name());
            prefs.put("heroes", joinHeroes(unlockedHeroes));
            prefs.put("maps", String.join(",", unlockedMaps));
            for (Hero hero : Hero.values()) {
                prefs.put("skins_" + hero.name(), String.join(",", unlockedSkins.get(hero)));
                prefs.put("selected_" + hero.name(), selectedSkins.get(hero));
            }
        }

        void ensureSelections() {
            if (!unlockedHeroes.contains(activeHero) || !activeHero.selectable) {
                activeHero = Hero.JACK;
            }
            if (unlockedMaps.isEmpty()) {
                unlockedMaps.add("Orbital Ring");
            }
            for (Hero hero : Hero.values()) {
                unlockedSkins.computeIfAbsent(hero, unused -> new HashSet<>(List.of("Base")));
                if (!unlockedSkins.get(hero).contains(selectedSkins.getOrDefault(hero, "Base"))) {
                    selectedSkins.put(hero, "Base");
                }
            }
        }

        boolean hasHero(Hero hero) {
            return unlockedHeroes.contains(hero);
        }

        String skinOf(Hero hero) {
            return selectedSkins.getOrDefault(hero, "Base");
        }

        void unlockHero(Hero hero) {
            unlockedHeroes.add(hero);
            save();
        }

        void unlockMap(String map) {
            unlockedMaps.add(map);
            save();
        }

        void unlockSkin(Hero hero, String skin) {
            unlockedSkins.computeIfAbsent(hero, unused -> new HashSet<>(List.of("Base"))).add(skin);
            save();
        }

        void applyCoins(int delta) {
            coins = Math.max(0, coins + delta);
            save();
        }

        List<Hero> selectableHeroes() {
            List<Hero> result = new ArrayList<>();
            for (Hero hero : Hero.values()) {
                if (hero.selectable && unlockedHeroes.contains(hero)) {
                    result.add(hero);
                }
            }
            return result;
        }

        private Set<Hero> parseHeroes(String text) {
            Set<Hero> result = new HashSet<>();
            for (String part : text.split(",")) {
                try {
                    result.add(Hero.valueOf(part.trim()));
                } catch (Exception ignored) {
                }
            }
            result.add(Hero.JACK);
            result.add(Hero.SARAH);
            result.add(Hero.RED);
            return result;
        }

        private Set<String> parseStrings(String text) {
            Set<String> result = new HashSet<>();
            for (String part : text.split(",")) {
                String clean = part.trim();
                if (!clean.isEmpty()) {
                    result.add(clean);
                }
            }
            if (result.isEmpty()) {
                result.add("Base");
            }
            return result;
        }

        private String joinHeroes(Set<Hero> heroes) {
            StringBuilder sb = new StringBuilder();
            boolean first = true;
            for (Hero hero : heroes) {
                if (!first) sb.append(",");
                sb.append(hero.name());
                first = false;
            }
            return sb.toString();
        }
    }

    abstract class ScreenPanel extends JPanel {
        ScreenPanel() {
            setOpaque(true);
            setBackground(new Color(7, 12, 26));
            setLayout(new BorderLayout());
        }

        JButton actionButton(String text, Color top, Color bottom) {
            JButton button = new JButton(text);
            button.setForeground(Color.WHITE);
            button.setFocusPainted(false);
            button.setContentAreaFilled(false);
            button.setFont(new Font("Impact", Font.PLAIN, 28));
            button.setBorder(BorderFactory.createEmptyBorder(16, 18, 16, 18));
            button.putClientProperty("top", top);
            button.putClientProperty("bottom", bottom);
            button.setUI(new javax.swing.plaf.basic.BasicButtonUI() {
                @Override
                public void paint(Graphics g, javax.swing.JComponent c) {
                    Graphics2D g2 = (Graphics2D) g.create();
                    JButton b = (JButton) c;
                    Color t = (Color) b.getClientProperty("top");
                    Color bo = (Color) b.getClientProperty("bottom");
                    g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
                    g2.setPaint(new GradientPaint(0, 0, t, 0, c.getHeight(), bo));
                    g2.fillRoundRect(0, 0, c.getWidth(), c.getHeight(), 24, 24);
                    g2.setColor(new Color(255, 255, 255, 45));
                    g2.drawRoundRect(1, 1, c.getWidth() - 3, c.getHeight() - 3, 24, 24);
                    super.paint(g2, c);
                    g2.dispose();
                }
            });
            return button;
        }

        JButton subtleButton(String text) {
            return actionButton(text, new Color(113, 135, 199), new Color(62, 76, 122));
        }
    }

    class MenuPanel extends ScreenPanel {
        private final JLabel coins = label("", 28, new Color(255, 214, 101));
        private final JLabel heroName = label("", 24, Color.WHITE);
        private final JLabel heroSkin = label("", 16, new Color(198, 235, 255));
        private final JLabel heroMap = label("", 16, new Color(198, 235, 255));
        private final JLabel tip = label("", 15, new Color(180, 235, 255));
        private final HeroPreview mainPreview = new HeroPreview(() -> save.activeHero, () -> save.skinOf(save.activeHero), true);
        private final HeroPreview sidePreview = new HeroPreview(() -> save.activeHero, () -> save.skinOf(save.activeHero), false);

        MenuPanel() {
            SpaceBackdrop backdrop = new SpaceBackdrop();
            add(backdrop, BorderLayout.CENTER);
            backdrop.setLayout(new BorderLayout());

            JPanel overlay = new JPanel(new BorderLayout());
            overlay.setOpaque(false);
            overlay.setBorder(BorderFactory.createEmptyBorder(22, 24, 22, 24));
            backdrop.add(overlay, BorderLayout.CENTER);

            JPanel top = new JPanel(new BorderLayout());
            top.setOpaque(false);
            JPanel brand = new JPanel();
            brand.setOpaque(false);
            brand.setLayout(new BoxLayout(brand, BoxLayout.Y_AXIS));
            brand.add(label("G.M. Studios", 16, new Color(174, 228, 255)));
            brand.add(Box.createVerticalStrut(8));
            brand.add(new LogoHeader());
            brand.add(label("Arena turbo galactica con heroes, skins y rutas espaciales extremas", 15, new Color(202, 236, 255)));
            top.add(brand, BorderLayout.WEST);
            JPanel badge = new RoundedPanel(new Color(255, 207, 88, 40), 30);
            badge.setBorder(BorderFactory.createEmptyBorder(14, 18, 14, 18));
            badge.add(coins);
            top.add(badge, BorderLayout.EAST);
            overlay.add(top, BorderLayout.NORTH);

            JPanel center = new JPanel(new GridLayout(1, 3, 18, 18));
            center.setOpaque(false);
            center.add(buildMenuActions());
            center.add(wrap(mainPreview));
            center.add(buildProfileCard());
            overlay.add(center, BorderLayout.CENTER);
        }

        JPanel buildMenuActions() {
            JPanel panel = new RoundedPanel(new Color(10, 18, 36, 185), 32);
            panel.setBorder(BorderFactory.createEmptyBorder(20, 20, 20, 20));
            panel.setLayout(new BoxLayout(panel, BoxLayout.Y_AXIS));
            panel.add(label("Temporada actual", 15, new Color(174, 228, 255)));
            panel.add(Box.createVerticalStrut(10));
            JLabel h = label("Choque estelar con energia de torneo", 32, Color.WHITE);
            h.setFont(new Font("Impact", Font.PLAIN, 34));
            panel.add(h);
            panel.add(Box.createVerticalStrut(12));
            panel.add(htmlLabel("Construye tu escuadron, abre cajas, desbloquea heroes y entra al combate o a la ruta espacial.", 15, 340));
            panel.add(Box.createVerticalStrut(18));

            JButton solo = actionButton("Solo", new Color(255, 217, 108), new Color(229, 155, 49));
            JButton multi = actionButton("Multijugador", new Color(124, 236, 255), new Color(43, 120, 255));
            JButton travel = actionButton("Viaje Interestelar", new Color(255, 148, 120), new Color(217, 60, 60));
            JButton hero = subtleButton("Heroe");
            JButton shop = subtleButton("Tienda");
            for (JButton b : List.of(solo, multi, travel, hero, shop)) {
                b.setAlignmentX(LEFT_ALIGNMENT);
                b.setMaximumSize(new Dimension(Integer.MAX_VALUE, 68));
                panel.add(b);
                panel.add(Box.createVerticalStrut(10));
            }

            solo.addActionListener(e -> openSetup(Mode.SOLO));
            multi.addActionListener(e -> openSetup(Mode.MULTI));
            travel.addActionListener(e -> openSetup(Mode.TRAVEL));
            hero.addActionListener(e -> showScreen("hero"));
            shop.addActionListener(e -> showScreen("shop"));
            return panel;
        }

        JPanel buildProfileCard() {
            JPanel panel = new RoundedPanel(new Color(10, 18, 36, 185), 32);
            panel.setBorder(BorderFactory.createEmptyBorder(18, 18, 18, 18));
            panel.setLayout(new BoxLayout(panel, BoxLayout.Y_AXIS));
            panel.add(label("Heroe activo", 15, new Color(174, 228, 255)));
            panel.add(Box.createVerticalStrut(6));
            sidePreview.setPreferredSize(new Dimension(220, 220));
            panel.add(sidePreview);
            panel.add(Box.createVerticalStrut(10));
            panel.add(heroName);
            panel.add(heroSkin);
            panel.add(heroMap);
            panel.add(Box.createVerticalStrut(18));
            panel.add(label("Lucas", 15, new Color(174, 228, 255)));
            panel.add(Box.createVerticalStrut(8));
            panel.add(tip);
            return panel;
        }

        JPanel wrap(JPanel child) {
            JPanel panel = new RoundedPanel(new Color(10, 18, 36, 165), 34);
            panel.setLayout(new BorderLayout());
            panel.add(child, BorderLayout.CENTER);
            return panel;
        }

        void openSetup(Mode mode) {
            selectedMode = mode;
            selectedMap = save.unlockedMaps.iterator().next();
            selectedOpponent = save.selectableHeroes().stream().filter(hero -> hero != save.activeHero).findFirst().orElse(Hero.SARAH);
            setupPanel.refresh();
            showScreen("setup");
        }

        void refresh() {
            coins.setText("$$ " + save.coins);
            heroName.setText(save.activeHero.display);
            heroSkin.setText("Skin: " + save.skinOf(save.activeHero));
            heroMap.setText("Mapa favorito: " + save.unlockedMaps.iterator().next());
            String[] tips = {
                "Lucas: Si el rival falla, entra con todo.",
                "Lucas: Faitan entra mejor despues del salto rival.",
                "Lucas: En Viaje Interestelar, piensa en diagonal."
            };
            tip.setText("<html><div style='width:240px'>" + tips[(int) (System.currentTimeMillis() / 7000) % tips.length] + "</div></html>");
            repaint();
        }
    }

    class HeroPanel extends ListingPanel {
        HeroPanel() {
            super("Heroe", "Escoge heroe, skin y estilo");
        }

        @Override
        void rebuild() {
            content.removeAll();
            content.setLayout(new GridLayout(0, 2, 18, 18));
            for (Hero hero : List.of(Hero.JACK, Hero.SARAH, Hero.RED, Hero.LUCAS, Hero.FAITAN)) {
                content.add(heroCard(hero));
            }
        }
    }

    class ShopPanel extends ListingPanel {
        ShopPanel() {
            super("Tienda", "Lootboxes, heroes especiales y nuevos sectores");
        }

        @Override
        void rebuild() {
            content.removeAll();
            content.setLayout(new GridLayout(2, 2, 18, 18));
            content.add(shopCard("Space Lootbox", "Puede traer skins, mapas o incluso a Lucas.", 100, () -> buyLootbox(), new HeroPreview(() -> Hero.RED, () -> "Moda", false)));
            content.add(shopCard("Lucas", "Compra directa del amigo inseparable de R.E.D.", 500, () -> buyLucas(), new HeroPreview(() -> Hero.LUCAS, () -> save.skinOf(Hero.LUCAS), false)));
            content.add(shopCard("Faitan", "Ninja de doble filo. Solo aparece tras conseguir a Lucas.", 900, () -> buyFaitan(), new HeroPreview(() -> Hero.FAITAN, () -> save.skinOf(Hero.FAITAN), false)));
            JPanel info = new RoundedPanel(new Color(12, 20, 42, 180), 28);
            info.setBorder(BorderFactory.createEmptyBorder(18, 18, 18, 18));
            info.setLayout(new BoxLayout(info, BoxLayout.Y_AXIS));
            info.add(label("Inventario", 16, new Color(174, 228, 255)));
            info.add(Box.createVerticalStrut(12));
            info.add(htmlLabel(save.shopMessage + "<br><br>Monedas actuales: $$ " + save.coins, 16, 320));
            content.add(info);
        }
    }

    abstract class ListingPanel extends ScreenPanel {
        final JPanel content = new JPanel();

        ListingPanel(String eyebrow, String title) {
            setBorder(BorderFactory.createEmptyBorder(24, 24, 24, 24));
            content.setOpaque(false);
            JPanel top = new JPanel(new BorderLayout());
            top.setOpaque(false);
            top.add(titlePanel(eyebrow, title), BorderLayout.WEST);
            JButton back = subtleButton("Volver");
            back.addActionListener(e -> {
                refreshAll(null);
                showScreen("menu");
            });
            top.add(back, BorderLayout.EAST);
            add(top, BorderLayout.NORTH);
            add(content, BorderLayout.CENTER);
        }

        void refresh() {
            rebuild();
            revalidate();
            repaint();
        }

        abstract void rebuild();
    }

    class SetupPanel extends ScreenPanel {
        private final JPanel difficultyGrid = new JPanel(new GridLayout(1, 3, 10, 10));
        private final JPanel mapGrid = new JPanel(new GridLayout(0, 2, 10, 10));
        private final JPanel rivalGrid = new JPanel(new GridLayout(0, 2, 10, 10));
        private final JLabel summary = label("", 16, new Color(210, 236, 255));

        SetupPanel() {
            setBorder(BorderFactory.createEmptyBorder(24, 24, 24, 24));
            difficultyGrid.setOpaque(false);
            mapGrid.setOpaque(false);
            rivalGrid.setOpaque(false);

            JPanel top = new JPanel(new BorderLayout());
            top.setOpaque(false);
            top.add(titlePanel("Configura", "Elige sector, dificultad y rival"), BorderLayout.WEST);
            JButton back = subtleButton("Cancelar");
            back.addActionListener(e -> showScreen("menu"));
            top.add(back, BorderLayout.EAST);
            add(top, BorderLayout.NORTH);

            JPanel center = new JPanel(new GridLayout(1, 2, 18, 18));
            center.setOpaque(false);

            JPanel left = new RoundedPanel(new Color(12, 20, 42, 180), 28);
            left.setBorder(BorderFactory.createEmptyBorder(18, 18, 18, 18));
            left.setLayout(new BoxLayout(left, BoxLayout.Y_AXIS));
            left.add(label("Dificultad", 16, new Color(174, 228, 255)));
            left.add(Box.createVerticalStrut(10));
            left.add(difficultyGrid);
            left.add(Box.createVerticalStrut(16));
            left.add(label("Mapa o sector", 16, new Color(174, 228, 255)));
            left.add(Box.createVerticalStrut(10));
            left.add(mapGrid);
            left.add(Box.createVerticalStrut(16));
            left.add(label("Rival", 16, new Color(174, 228, 255)));
            left.add(Box.createVerticalStrut(10));
            left.add(rivalGrid);
            center.add(left);

            JPanel right = new RoundedPanel(new Color(12, 20, 42, 180), 28);
            right.setBorder(BorderFactory.createEmptyBorder(18, 18, 18, 18));
            right.setLayout(new BoxLayout(right, BoxLayout.Y_AXIS));
            HeroPreview preview = new HeroPreview(() -> save.activeHero, () -> save.skinOf(save.activeHero), true);
            preview.setPreferredSize(new Dimension(280, 280));
            right.add(preview);
            right.add(Box.createVerticalStrut(12));
            right.add(label("Tu heroe: " + save.activeHero.display, 24, Color.WHITE));
            right.add(Box.createVerticalStrut(12));
            summary.setVerticalAlignment(SwingConstants.TOP);
            right.add(summary);
            right.add(Box.createVerticalGlue());
            JButton start = actionButton("Iniciar", new Color(255, 217, 108), new Color(229, 155, 49));
            start.addActionListener(e -> gamePanel.startGame(selectedMode, selectedDifficulty, selectedMap, selectedOpponent));
            right.add(start);
            center.add(right);

            add(center, BorderLayout.CENTER);
        }

        void refresh() {
            difficultyGrid.removeAll();
            mapGrid.removeAll();
            rivalGrid.removeAll();

            for (Difficulty difficulty : Difficulty.values()) {
                JButton button = subtleButton(difficulty.label);
                button.setEnabled(selectedMode == Mode.SOLO);
                button.addActionListener(e -> {
                    selectedDifficulty = difficulty;
                    refresh();
                });
                difficultyGrid.add(button);
            }

            for (String map : save.unlockedMaps) {
                JButton button = subtleButton(map);
                button.addActionListener(e -> {
                    selectedMap = map;
                    refresh();
                });
                mapGrid.add(button);
            }

            rivalGrid.setVisible(selectedMode == Mode.MULTI);
            for (Hero hero : save.selectableHeroes()) {
                if (hero == save.activeHero) continue;
                JButton button = subtleButton(hero.display);
                button.addActionListener(e -> {
                    selectedOpponent = hero;
                    refresh();
                });
                rivalGrid.add(button);
            }

            if (selectedMode == Mode.TRAVEL) {
                summary.setText("<html><div style='width:340px'>" + save.activeHero.display + " pilotara por " + selectedMap + ". Si sobrevives 35 segundos ganas 28 monedas; si fallas pierdes 12.</div></html>");
            } else if (selectedMode == Mode.MULTI) {
                summary.setText("<html><div style='width:340px'>" + save.activeHero.display + " luchara contra " + selectedOpponent.display + " en " + selectedMap + ". En multijugador ambos ganan 5 monedas.</div></html>");
            } else {
                Hero enemy = Hero.fromDifficulty(selectedDifficulty);
                summary.setText("<html><div style='width:340px'>" + save.activeHero.display + " luchara contra " + enemy.display + " en " + selectedMap + ". Recompensa: +" + selectedDifficulty.winReward + ", derrota: -" + selectedDifficulty.losePenalty + ".</div></html>");
            }

            revalidate();
            repaint();
        }
    }

    class GamePanel extends JPanel {
        private final Timer timer;
        private final Set<Integer> pressed = new HashSet<>();
        private Match match;
        private String resultTitle = "";
        private String resultText = "";

        GamePanel() {
            setBackground(new Color(7, 12, 26));
            setFocusable(true);
            addKeyListener(new KeyAdapter() {
                @Override
                public void keyPressed(KeyEvent e) {
                    if (e.getKeyCode() == KeyEvent.VK_ESCAPE) {
                        timer.stop();
                        refreshAll(null);
                        showScreen("menu");
                        return;
                    }
                    pressed.add(e.getKeyCode());
                }

                @Override
                public void keyReleased(KeyEvent e) {
                    pressed.remove(e.getKeyCode());
                }
            });
            timer = new Timer(16, e -> tick());
        }

        void startGame(Mode mode, Difficulty difficulty, String map, Hero opponent) {
            match = new Match(mode, difficulty, map, opponent);
            if (mode != Mode.TRAVEL) {
                match.left.hero = save.activeHero;
                match.left.skin = save.skinOf(save.activeHero);
                match.left.hp = save.activeHero.hp;
                if (mode == Mode.MULTI && save.hasHero(match.right.hero)) {
                    match.right.skin = save.skinOf(match.right.hero);
                }
                match.right.hp = match.right.hero.hp;
            }
            resultTitle = "";
            resultText = "";
            timer.start();
            showScreen("game");
            requestFocusInWindow();
        }

        void tick() {
            if (match == null || match.finished) {
                repaint();
                return;
            }
            if (match.mode == Mode.TRAVEL) {
                tickTravel();
            } else {
                tickBattle();
            }
            repaint();
        }

        void tickBattle() {
            match.elapsed += 0.016;
            match.timeLeft = Math.max(0, match.timeLeft - 0.016);
            updateFighter(match.left, false);
            if (match.mode == Mode.MULTI) {
                updateFighter(match.right, true);
            } else {
                updateAi(match.right);
            }
            moveFighter(match.left);
            moveFighter(match.right);
            moveProjectiles();
            if (match.timeLeft <= 0 || match.left.hp <= 0 || match.right.hp <= 0) {
                finishBattle();
            }
        }

        void tickTravel() {
            match.elapsed += 0.016;
            match.timeLeft = Math.max(0, match.timeLeft - 0.016);
            if (pressed.contains(KeyEvent.VK_A) || pressed.contains(KeyEvent.VK_LEFT)) match.shipX -= 6;
            if (pressed.contains(KeyEvent.VK_D) || pressed.contains(KeyEvent.VK_RIGHT)) match.shipX += 6;
            if (pressed.contains(KeyEvent.VK_W) || pressed.contains(KeyEvent.VK_UP)) match.shipY -= 6;
            if (pressed.contains(KeyEvent.VK_S) || pressed.contains(KeyEvent.VK_DOWN)) match.shipY += 6;
            match.shipX = clamp(match.shipX, 80, getWidth() - 140);
            match.shipY = clamp(match.shipY, 100, getHeight() - 120);

            if (RANDOM.nextDouble() < 0.035) {
                match.meteors.add(new TravelObject(getWidth() + 20, 120 + RANDOM.nextInt(Math.max(120, getHeight() - 240)), 18 + RANDOM.nextInt(18), 4 + RANDOM.nextInt(4)));
            }
            if (RANDOM.nextDouble() < 0.02) {
                match.shots.add(new TravelObject(getWidth() + 10, 110 + RANDOM.nextInt(Math.max(110, getHeight() - 220)), 0, 10 + RANDOM.nextInt(4)));
            }

            moveTravelList(match.meteors, true);
            moveTravelList(match.shots, false);
            collideTravel();

            if (match.shipHp <= 0) {
                save.applyCoins(-12);
                finishGame("Nave dañada", "Tu nave no aguanto el fuego enemigo. Perdiste 12 monedas.");
            } else if (match.timeLeft <= 0) {
                save.applyCoins(28);
                finishGame("Ruta superada", "Sobreviviste al Viaje Interestelar y ganaste 28 monedas.");
            }
        }

        void updateFighter(Fighter fighter, boolean second) {
            int left = second ? KeyEvent.VK_LEFT : KeyEvent.VK_A;
            int right = second ? KeyEvent.VK_RIGHT : KeyEvent.VK_D;
            int jump = second ? KeyEvent.VK_UP : KeyEvent.VK_W;
            int attack = second ? KeyEvent.VK_DOWN : KeyEvent.VK_S;
            fighter.vx = 0;
            if (pressed.contains(left)) fighter.vx = -fighter.hero.speed / 24.0;
            if (pressed.contains(right)) fighter.vx = fighter.hero.speed / 24.0;
            if (pressed.contains(jump) && fighter.onGround) {
                fighter.vy = -20;
                fighter.onGround = false;
            }
            if (pressed.contains(attack)) usePower(fighter);
        }

        void updateAi(Fighter fighter) {
            Fighter target = match.left;
            double dx = target.x - fighter.x;
            fighter.vx = Math.abs(dx) > fighter.hero.reach + 28 ? Math.signum(dx) * fighter.hero.speed / 28.0 : 0;
            if (Math.abs(dx) < fighter.hero.reach + 30 && RANDOM.nextDouble() < 0.12) {
                usePower(fighter);
            }
            if (fighter.onGround && RANDOM.nextDouble() < 0.015) {
                fighter.vy = -20;
                fighter.onGround = false;
            }
        }

        void usePower(Fighter fighter) {
            if (fighter.cooldown > 0) return;
            fighter.cooldown = fighter.hero.cooldown;
            Fighter target = fighter == match.left ? match.right : match.left;
            double dx = target.x - fighter.x;
            fighter.facing = dx >= 0 ? 1 : -1;
            if (fighter.hero.type == AttackType.PROJECTILE) {
                match.projectiles.add(new Projectile(fighter.x + fighter.facing * 40, fighter.y - 40, fighter.facing * 11, fighter.hero.damage, fighter));
                return;
            }
            if (fighter.hero.type == AttackType.DASH) {
                fighter.x += fighter.facing * 46;
            }
            if (Math.abs(dx) <= fighter.hero.reach + 22 && Math.abs(target.y - fighter.y) < 80) {
                target.hp = Math.max(0, target.hp - fighter.hero.damage);
                target.x += fighter.facing * 18;
            }
        }

        void moveFighter(Fighter fighter) {
            fighter.cooldown = Math.max(0, fighter.cooldown - 0.016);
            fighter.x += fighter.vx;
            fighter.y += fighter.vy;
            fighter.vy += 1.1;
            if (fighter.y >= getHeight() - 170) {
                fighter.y = getHeight() - 170;
                fighter.vy = 0;
                fighter.onGround = true;
            }
            fighter.x = clamp(fighter.x, 60, getWidth() - 120);
        }

        void moveProjectiles() {
            for (int i = match.projectiles.size() - 1; i >= 0; i--) {
                Projectile projectile = match.projectiles.get(i);
                projectile.x += projectile.vx;
                Fighter target = projectile.owner == match.left ? match.right : match.left;
                if (Math.abs(projectile.x - target.x) < 34 && Math.abs(projectile.y - target.y) < 70) {
                    target.hp = Math.max(0, target.hp - projectile.damage);
                    match.projectiles.remove(i);
                } else if (projectile.x < -40 || projectile.x > getWidth() + 40) {
                    match.projectiles.remove(i);
                }
            }
        }

        void moveTravelList(List<TravelObject> list, boolean meteor) {
            for (int i = list.size() - 1; i >= 0; i--) {
                TravelObject obj = list.get(i);
                obj.x -= obj.speed;
                obj.rotation += meteor ? 0.08 : 0;
                if (obj.x < -80) list.remove(i);
            }
        }

        void collideTravel() {
            for (int i = match.meteors.size() - 1; i >= 0; i--) {
                TravelObject meteor = match.meteors.get(i);
                double dx = meteor.x - match.shipX;
                double dy = meteor.y - match.shipY;
                if (dx * dx + dy * dy < 1800) {
                    match.shipHp = Math.max(0, match.shipHp - 18);
                    match.meteors.remove(i);
                }
            }
            for (int i = match.shots.size() - 1; i >= 0; i--) {
                TravelObject shot = match.shots.get(i);
                if (Math.abs(shot.x - match.shipX) < 44 && Math.abs(shot.y - match.shipY) < 24) {
                    match.shipHp = Math.max(0, match.shipHp - 10);
                    match.shots.remove(i);
                }
            }
        }

        void finishBattle() {
            if (match.mode == Mode.MULTI) {
                save.applyCoins(5);
                finishGame(match.left.hp >= match.right.hp ? "Jugador 1 gana" : "Jugador 2 gana", "Ambos reciben 5 monedas para seguir jugando.");
            } else if (match.left.hp >= match.right.hp) {
                save.applyCoins(match.difficulty.winReward);
                finishGame("Victoria", "Ganaste " + match.difficulty.winReward + " monedas en " + match.difficulty.label + ".");
            } else {
                save.applyCoins(-match.difficulty.losePenalty);
                finishGame("Derrota", "Perdiste " + match.difficulty.losePenalty + " monedas en " + match.difficulty.label + ".");
            }
        }

        void finishGame(String title, String text) {
            timer.stop();
            match.finished = true;
            resultTitle = title;
            resultText = text;
            refreshAll(text);
        }

        @Override
        protected void paintComponent(Graphics g) {
            super.paintComponent(g);
            if (match == null) return;
            Graphics2D g2 = (Graphics2D) g.create();
            g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            paintScene(g2);
            paintHud(g2);
            if (match.finished) paintResult(g2);
            g2.dispose();
        }

        void paintScene(Graphics2D g2) {
            paintMapBackground(g2, match.map, getWidth(), getHeight(), match.elapsed);
            if (match.mode == Mode.TRAVEL) {
                paintTravel(g2);
            } else {
                paintBattle(g2);
            }
        }

        void paintBattle(Graphics2D g2) {
            g2.setColor(new Color(12, 20, 38));
            g2.fillRect(0, getHeight() - 130, getWidth(), 130);
            g2.setColor(new Color(255, 205, 88, 160));
            g2.fillRect(0, getHeight() - 138, getWidth(), 10);
            paintHeroSprite(g2, match.left.hero, PaletteBook.get(match.left.hero, match.left.skin), (int) match.left.x, (int) match.left.y, match.left.facing, match.elapsed * 8, false);
            paintHeroSprite(g2, match.right.hero, PaletteBook.get(match.right.hero, match.right.skin), (int) match.right.x, (int) match.right.y, match.right.facing, match.elapsed * 8, false);
            g2.setColor(new Color(130, 232, 255));
            for (Projectile projectile : match.projectiles) {
                g2.fillOval((int) projectile.x - 8, (int) projectile.y - 8, 16, 16);
            }
        }

        void paintTravel(Graphics2D g2) {
            for (int i = 0; i < 7; i++) {
                g2.setColor(new Color(120, 233, 255, 50));
                int y = 90 + i * 80 + (int) (Math.sin(match.elapsed * 2 + i) * 8);
                g2.drawLine(0, y, getWidth(), y);
            }
            g2.setColor(Color.WHITE);
            g2.fillRoundRect(match.shipX - 26, match.shipY - 12, 52, 24, 10, 10);
            g2.setColor(new Color(84, 233, 255));
            g2.fillRect(match.shipX + 8, match.shipY - 6, 18, 12);
            g2.setColor(new Color(255, 188, 93));
            g2.fillRect(match.shipX - 34, match.shipY - 4, 10, 8);
            g2.setColor(new Color(156, 110, 83));
            for (TravelObject meteor : match.meteors) {
                g2.fill(new Ellipse2D.Double(meteor.x - meteor.size, meteor.y - meteor.size, meteor.size * 2.0, meteor.size * 2.0));
            }
            g2.setColor(new Color(131, 235, 255));
            for (TravelObject shot : match.shots) {
                g2.fillRoundRect((int) shot.x - 18, (int) shot.y - 4, 36, 8, 8, 8);
            }
        }

        void paintHud(Graphics2D g2) {
            g2.setColor(new Color(8, 14, 30, 190));
            g2.fillRoundRect(18, 18, getWidth() - 36, 74, 24, 24);
            g2.setColor(Color.WHITE);
            g2.setFont(new Font("Impact", Font.PLAIN, 26));
            g2.drawString("$$ " + save.coins, getWidth() / 2 - 40, 48);
            g2.drawString(String.valueOf((int) Math.ceil(match.timeLeft)), getWidth() / 2 - 10, 78);
            drawBar(g2, 26, 52, 280, match.mode == Mode.TRAVEL ? match.shipHp : match.left.hp, 100);
            drawBar(g2, getWidth() - 306, 52, 280, match.mode == Mode.TRAVEL ? (int) ((35 - match.timeLeft) * 100 / 35) : match.right.hp, 100);
        }

        void drawBar(Graphics2D g2, int x, int y, int width, int value, int max) {
            g2.setColor(new Color(255, 255, 255, 55));
            g2.fillRoundRect(x, y, width, 18, 12, 12);
            g2.setPaint(new GradientPaint(x, y, new Color(145, 255, 139), x + width, y, new Color(249, 230, 98)));
            g2.fillRoundRect(x, y, width * Math.max(0, value) / max, 18, 12, 12);
        }

        void paintResult(Graphics2D g2) {
            g2.setColor(new Color(4, 8, 18, 200));
            g2.fillRect(0, 0, getWidth(), getHeight());
            int w = 540;
            int h = 220;
            int x = getWidth() / 2 - w / 2;
            int y = getHeight() / 2 - h / 2;
            g2.setColor(new Color(12, 20, 42, 240));
            g2.fillRoundRect(x, y, w, h, 28, 28);
            g2.setColor(Color.WHITE);
            g2.setFont(new Font("Impact", Font.PLAIN, 42));
            g2.drawString(resultTitle, x + 38, y + 68);
            g2.setFont(new Font("SansSerif", Font.BOLD, 18));
            g2.drawString(resultText, x + 38, y + 118);
            g2.setFont(new Font("SansSerif", Font.BOLD, 16));
            g2.drawString("Cierra esta partida con ESC para volver al menu.", x + 38, y + 168);
        }
    }

    static class Match {
        final Mode mode;
        final Difficulty difficulty;
        final String map;
        final Hero enemy;
        double timeLeft;
        double elapsed;
        boolean finished;
        Fighter left;
        Fighter right;
        int shipHp = 100;
        int shipX = 180;
        int shipY = 320;
        final List<Projectile> projectiles = new ArrayList<>();
        final List<TravelObject> meteors = new ArrayList<>();
        final List<TravelObject> shots = new ArrayList<>();

        Match(Mode mode, Difficulty difficulty, String map, Hero opponent) {
            this.mode = mode;
            this.difficulty = difficulty;
            this.map = map;
            this.enemy = mode == Mode.SOLO ? Hero.fromDifficulty(difficulty) : opponent;
            this.timeLeft = mode == Mode.TRAVEL ? 35 : 60;
            if (mode != Mode.TRAVEL) {
                left = new Fighter(Hero.JACK, "Base", 220, 480, 1);
                right = new Fighter(this.enemy, "Base", 860, 480, -1);
            }
        }
    }

    static class Fighter {
        Hero hero;
        String skin;
        double x;
        double y;
        double vx;
        double vy;
        double cooldown;
        int hp;
        boolean onGround = true;
        int facing;

        Fighter(Hero hero, String skin, double x, double y, int facing) {
            this.hero = hero;
            this.skin = skin;
            this.x = x;
            this.y = y;
            this.facing = facing;
            this.hp = hero.hp;
        }
    }

    static class Projectile {
        double x;
        double y;
        double vx;
        int damage;
        Fighter owner;

        Projectile(double x, double y, double vx, int damage, Fighter owner) {
            this.x = x;
            this.y = y;
            this.vx = vx;
            this.damage = damage;
            this.owner = owner;
        }
    }

    static class TravelObject {
        int x;
        int y;
        int size;
        int speed;
        double rotation;

        TravelObject(int x, int y, int size, int speed) {
            this.x = x;
            this.y = y;
            this.size = size;
            this.speed = speed;
        }
    }

    static class RoundedPanel extends JPanel {
        private final Color fill;
        private final int radius;

        RoundedPanel(Color fill, int radius) {
            this.fill = fill;
            this.radius = radius;
            setOpaque(false);
        }

        @Override
        protected void paintComponent(Graphics g) {
            Graphics2D g2 = (Graphics2D) g.create();
            g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            g2.setColor(fill);
            g2.fill(new RoundRectangle2D.Double(0, 0, getWidth(), getHeight(), radius, radius));
            g2.dispose();
            super.paintComponent(g);
        }
    }

    class SpaceBackdrop extends JPanel {
        SpaceBackdrop() {
            setOpaque(true);
            setBackground(new Color(7, 12, 26));
        }

        @Override
        protected void paintComponent(Graphics g) {
            super.paintComponent(g);
            Graphics2D g2 = (Graphics2D) g.create();
            paintMapBackground(g2, "Orbital Ring", getWidth(), getHeight(), System.nanoTime() / 1_000_000_000.0);
            drawShip(g2, -40, 90, 440, 150);
            drawShip(g2, getWidth() - 500, getHeight() / 2 + 70, 520, 170);
            drawFighterTrail(g2, (int) ((System.currentTimeMillis() / 8) % (getWidth() + 240)) - 120, 170);
            drawFighterTrail(g2, (int) ((System.currentTimeMillis() / 10) % (getWidth() + 240)) - 120, 300);
            g2.dispose();
        }

        void drawShip(Graphics2D g2, int x, int y, int w, int h) {
            g2.setColor(new Color(32, 53, 99, 120));
            g2.fillRoundRect(x, y, w, h, 160, 160);
            g2.setColor(new Color(111, 226, 255, 120));
            g2.fillRoundRect(x + 60, y + h - 34, w - 120, 14, 18, 18);
        }

        void drawFighterTrail(Graphics2D g2, int x, int y) {
            g2.setColor(new Color(111, 226, 255, 180));
            g2.fillRoundRect(x, y, 120, 18, 18, 18);
            g2.setColor(new Color(255, 190, 88, 210));
            g2.fillRect(x - 18, y + 4, 18, 8);
        }
    }

    class LogoHeader extends JPanel {
        LogoHeader() {
            setOpaque(false);
            setPreferredSize(new Dimension(520, 170));
        }

        @Override
        protected void paintComponent(Graphics g) {
            Graphics2D g2 = (Graphics2D) g.create();
            g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            g2.setStroke(new BasicStroke(5f));
            int gx = 256;
            int gy = 16;
            g2.setPaint(new GradientPaint(gx, gy, new Color(124, 236, 255), gx + 150, gy + 40, new Color(19, 120, 219)));
            g2.fillRoundRect(gx, gy, 170, 40, 12, 12);
            g2.setColor(new Color(6, 42, 82));
            g2.drawRoundRect(gx, gy, 170, 40, 12, 12);
            g2.fillRect(gx + 34, gy + 12, 72, 9);
            Polygon grip = new Polygon(new int[]{gx + 58, gx + 88, gx + 80, gx + 64}, new int[]{gy + 40, gy + 40, gy + 68, gy + 68}, 4);
            g2.fillPolygon(grip);
            Polygon flash = new Polygon(new int[]{gx + 170, gx + 198, gx + 236, gx + 204}, new int[]{gy + 22, gy + 8, gy + 20, gy + 34}, 4);
            g2.setColor(Color.WHITE);
            g2.fillPolygon(flash);
            paintLogoText(g2, "BATTLE", 26, 88, 88);
            paintLogoText(g2, "OF", 186, 132, 42);
            paintLogoText(g2, "HEROES", 26, 138, 112);
            g2.dispose();
        }

        void paintLogoText(Graphics2D g2, String text, int x, int y, int size) {
            g2.setFont(new Font("Impact", Font.PLAIN, size));
            g2.setColor(new Color(8, 42, 82));
            g2.drawString(text, x, y);
            g2.setPaint(new GradientPaint(x, y - size, Color.WHITE, x, y, new Color(192, 220, 255)));
            g2.fill(g2.getFont().createGlyphVector(g2.getFontRenderContext(), text).getOutline(x, y));
            g2.setColor(new Color(77, 226, 255, 120));
            g2.draw(g2.getFont().createGlyphVector(g2.getFontRenderContext(), text).getOutline(x, y));
        }
    }

    class HeroPreview extends JPanel {
        private final HeroSupplier heroSupplier;
        private final SkinSupplier skinSupplier;
        private final boolean stage;

        HeroPreview(HeroSupplier heroSupplier, SkinSupplier skinSupplier, boolean stage) {
            this.heroSupplier = heroSupplier;
            this.skinSupplier = skinSupplier;
            this.stage = stage;
            setOpaque(false);
        }

        @Override
        protected void paintComponent(Graphics g) {
            Graphics2D g2 = (Graphics2D) g.create();
            g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            g2.setColor(new Color(255, 255, 255, 12));
            g2.fillRoundRect(0, 0, getWidth(), getHeight(), 24, 24);
            if (stage) {
                g2.setColor(new Color(100, 236, 255, 80));
                g2.drawOval(getWidth() / 2 - 66, getHeight() - 94, 132, 30);
                g2.drawOval(getWidth() / 2 - 96, getHeight() - 104, 192, 48);
            }
            paintHeroSprite(g2, heroSupplier.get(), PaletteBook.get(heroSupplier.get(), skinSupplier.get()), getWidth() / 2, stage ? getHeight() - 74 : getHeight() - 46, 1, System.nanoTime() / 1_000_000_000.0 * 8, stage);
            g2.dispose();
        }
    }

    interface HeroSupplier {
        Hero get();
    }

    interface SkinSupplier {
        String get();
    }

    JPanel heroCard(Hero hero) {
        boolean unlocked = save.hasHero(hero);
        JPanel card = new RoundedPanel(new Color(12, 20, 42, hero == save.activeHero ? 220 : 180), 28);
        card.setBorder(BorderFactory.createEmptyBorder(16, 16, 16, 16));
        card.setLayout(new BorderLayout(16, 16));
        HeroPreview preview = new HeroPreview(() -> hero, () -> unlocked ? save.skinOf(hero) : "Base", false);
        preview.setPreferredSize(new Dimension(180, 180));
        card.add(preview, BorderLayout.WEST);

        JPanel right = new JPanel();
        right.setOpaque(false);
        right.setLayout(new BoxLayout(right, BoxLayout.Y_AXIS));
        JLabel name = label(hero.display, 28, Color.WHITE);
        name.setFont(new Font("Impact", Font.PLAIN, 30));
        right.add(name);
        right.add(label(hero.title, 16, new Color(255, 210, 112)));
        right.add(Box.createVerticalStrut(10));
        right.add(htmlLabel(unlocked ? "Skin activa: " + save.skinOf(hero) : unlockText(hero), 15, 320));
        right.add(Box.createVerticalGlue());
        JPanel buttons = new JPanel(new GridLayout(1, 2, 10, 10));
        buttons.setOpaque(false);
        JButton use = utilityButton("Usar");
        JButton skin = utilityButton("Skin");
        use.setEnabled(unlocked);
        skin.setEnabled(unlocked);
        use.addActionListener(e -> {
            save.activeHero = hero;
            save.save();
            refreshAll(hero.display + " ahora lidera tu escuadron.");
        });
        skin.addActionListener(e -> cycleSkin(hero));
        buttons.add(use);
        buttons.add(skin);
        right.add(buttons);
        card.add(right, BorderLayout.CENTER);
        return card;
    }

    JPanel shopCard(String title, String body, int price, Runnable action, HeroPreview preview) {
        JPanel card = new RoundedPanel(new Color(12, 20, 42, 180), 28);
        card.setBorder(BorderFactory.createEmptyBorder(16, 16, 16, 16));
        card.setLayout(new BoxLayout(card, BoxLayout.Y_AXIS));
        JLabel head = label(title, 28, Color.WHITE);
        head.setFont(new Font("Impact", Font.PLAIN, 30));
        card.add(head);
        card.add(Box.createVerticalStrut(10));
        preview.setPreferredSize(new Dimension(220, 180));
        card.add(preview);
        card.add(Box.createVerticalStrut(12));
        card.add(htmlLabel(body, 15, 320));
        card.add(Box.createVerticalGlue());
        JButton button = utilityActionButton("Comprar (" + price + ")", new Color(124, 236, 255), new Color(43, 120, 255));
        button.addActionListener(e -> action.run());
        card.add(Box.createVerticalStrut(12));
        card.add(button);
        return card;
    }

    void buyLucas() {
        if (save.hasHero(Hero.LUCAS)) {
            refreshAll("Lucas ya esta desbloqueado.");
            return;
        }
        if (save.coins < 500) {
            refreshAll("No tienes 500 monedas todavia.");
            return;
        }
        save.applyCoins(-500);
        save.unlockHero(Hero.LUCAS);
        refreshAll("Compra completada: Lucas ya esta disponible.");
    }

    void buyFaitan() {
        if (save.hasHero(Hero.FAITAN)) {
            refreshAll("Faitan ya esta en tu equipo.");
            return;
        }
        if (!save.hasHero(Hero.LUCAS)) {
            refreshAll("Faitan solo aparece cuando ya tienes a Lucas.");
            return;
        }
        if (save.coins < 900) {
            refreshAll("Te faltan monedas para conseguir a Faitan.");
            return;
        }
        save.applyCoins(-900);
        save.unlockHero(Hero.FAITAN);
        refreshAll("Compra completada: Faitan ya esta listo para luchar.");
    }

    void buyLootbox() {
        if (save.coins < 100) {
            refreshAll("Te faltan monedas para comprar una Space Lootbox.");
            return;
        }
        save.applyCoins(-100);
        List<Runnable> rewards = new ArrayList<>();
        addSkinReward(rewards, Hero.JACK, "Titan");
        addSkinReward(rewards, Hero.JACK, "Ember");
        addSkinReward(rewards, Hero.SARAH, "Nova");
        addSkinReward(rewards, Hero.SARAH, "Aurora");
        addSkinReward(rewards, Hero.RED, "Moda");
        addSkinReward(rewards, Hero.RED, "Azul");
        addSkinReward(rewards, Hero.LUCAS, "Piloto");
        addSkinReward(rewards, Hero.LUCAS, "Cometa");
        addSkinReward(rewards, Hero.FAITAN, "Sombra");
        addSkinReward(rewards, Hero.FAITAN, "Relampago");
        for (String map : List.of("Crimson Moon", "Solar Citadel", "Crystal Grave")) {
            if (!save.unlockedMaps.contains(map)) {
                rewards.add(() -> {
                    save.unlockMap(map);
                    refreshAll("Lootbox: nuevo mapa " + map + ".");
                });
            }
        }
        if (!save.hasHero(Hero.LUCAS)) {
            rewards.add(() -> {
                save.unlockHero(Hero.LUCAS);
                refreshAll("Lootbox: Lucas se une al equipo.");
            });
        }
        if (rewards.isEmpty()) {
            save.applyCoins(35);
            refreshAll("La caja vino repetida y recuperaste 35 monedas.");
            return;
        }
        rewards.get(RANDOM.nextInt(rewards.size())).run();
    }

    void addSkinReward(List<Runnable> rewards, Hero hero, String skin) {
        if (!save.unlockedSkins.get(hero).contains(skin)) {
            rewards.add(() -> {
                save.unlockSkin(hero, skin);
                refreshAll("Lootbox: nueva skin " + skin + " para " + hero.display + ".");
            });
        }
    }

    void cycleSkin(Hero hero) {
        List<String> skins = new ArrayList<>(save.unlockedSkins.get(hero));
        skins.sort(String::compareTo);
        if (skins.size() <= 1) {
            refreshAll("Aun no tienes mas skins para " + hero.display + ".");
            return;
        }
        String current = save.skinOf(hero);
        int index = skins.indexOf(current);
        String next = skins.get((index + 1 + skins.size()) % skins.size());
        save.selectedSkins.put(hero, next);
        save.save();
        refreshAll(hero.display + " ahora usa la skin " + next + ".");
    }

    String unlockText(Hero hero) {
        if (hero == Hero.LUCAS) return "Lucas se compra o puede salir en lootbox.";
        if (hero == Hero.FAITAN) return "Faitan aparece para compra tras obtener a Lucas.";
        return "Disponible desde el inicio.";
    }

    JButton utilityButton(String text) {
        return utilityActionButton(text, new Color(113, 135, 199), new Color(62, 76, 122));
    }

    JButton utilityActionButton(String text, Color top, Color bottom) {
        JButton button = new JButton(text);
        button.setForeground(Color.WHITE);
        button.setFocusPainted(false);
        button.setContentAreaFilled(false);
        button.setFont(new Font("Impact", Font.PLAIN, 24));
        button.setBorder(BorderFactory.createEmptyBorder(12, 16, 12, 16));
        button.putClientProperty("top", top);
        button.putClientProperty("bottom", bottom);
        button.setUI(new javax.swing.plaf.basic.BasicButtonUI() {
            @Override
            public void paint(Graphics g, javax.swing.JComponent c) {
                Graphics2D g2 = (Graphics2D) g.create();
                JButton b = (JButton) c;
                g2.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
                g2.setPaint(new GradientPaint(0, 0, (Color) b.getClientProperty("top"), 0, c.getHeight(), (Color) b.getClientProperty("bottom")));
                g2.fillRoundRect(0, 0, c.getWidth(), c.getHeight(), 22, 22);
                g2.setColor(new Color(255, 255, 255, 45));
                g2.drawRoundRect(1, 1, c.getWidth() - 3, c.getHeight() - 3, 22, 22);
                super.paint(g2, c);
                g2.dispose();
            }
        });
        return button;
    }

    JPanel titlePanel(String eyebrow, String title) {
        JPanel panel = new JPanel();
        panel.setOpaque(false);
        panel.setLayout(new BoxLayout(panel, BoxLayout.Y_AXIS));
        panel.add(label(eyebrow, 15, new Color(174, 228, 255)));
        panel.add(Box.createVerticalStrut(8));
        JLabel heading = label(title, 34, Color.WHITE);
        heading.setFont(new Font("Impact", Font.PLAIN, 36));
        panel.add(heading);
        return panel;
    }

    JLabel label(String text, int size, Color color) {
        JLabel label = new JLabel(text);
        label.setForeground(color);
        label.setFont(new Font("SansSerif", Font.BOLD, size));
        return label;
    }

    JLabel htmlLabel(String text, int size, int width) {
        JLabel label = new JLabel("<html><div style='width:" + width + "px'>" + text + "</div></html>");
        label.setForeground(new Color(210, 236, 255));
        label.setFont(new Font("SansSerif", Font.BOLD, size));
        return label;
    }

    static int clamp(double value, int min, int max) {
        return (int) Math.max(min, Math.min(max, value));
    }

    static void paintMapBackground(Graphics2D g2, String map, int width, int height, double phase) {
        Color top = new Color(43, 75, 140);
        Color bottom = new Color(9, 13, 24);
        if ("Neon Dock".equals(map)) top = new Color(79, 42, 116);
        if ("Crimson Moon".equals(map)) top = new Color(108, 39, 51);
        if ("Solar Citadel".equals(map)) top = new Color(95, 78, 31);
        if ("Crystal Grave".equals(map)) top = new Color(21, 82, 105);
        g2.setPaint(new GradientPaint(0, 0, top, 0, height, bottom));
        g2.fillRect(0, 0, width, height);
        for (int i = 0; i < 40; i++) {
            g2.setColor(new Color(255, 255, 255, 150));
            g2.fillRect((i * 71 + (int) (phase * 12)) % width, 30 + (i * 17) % Math.max(220, height / 2), 2, 2);
        }
        g2.setColor(new Color(123, 202, 255, 70));
        g2.fillOval(width - 230, 60, 130, 130);
        g2.setColor(new Color(120, 220, 255, 80));
        g2.drawOval(width - 250, 112, 170, 40);
    }

    static void paintHeroSprite(Graphics2D g2, Hero hero, Appearance appearance, int centerX, int groundY, int facing, double phase, boolean stage) {
        int scale = stage ? 4 : 3;
        int bob = (int) (Math.sin(phase) * (stage ? 3 : 2));
        int legSwing = (int) (Math.sin(phase) * 4);
        Graphics2D copy = (Graphics2D) g2.create();
        copy.translate(centerX, groundY + bob);
        copy.scale(facing, 1);
        drawPart(copy, -7 + legSwing / 3, 12, 6, 16, appearance.boots, appearance.outline, scale);
        drawPart(copy, 2 - legSwing / 3, 12, 6, 16, appearance.boots, appearance.outline, scale);
        drawPart(copy, -8, 2, 18, 13, appearance.primary, appearance.outline, scale);
        drawPart(copy, -4, 6, 10, 4, appearance.secondary, appearance.outline, scale);
        drawPart(copy, -10, -4, 22, 12, appearance.secondary, appearance.outline, scale);
        drawPart(copy, -4, -9, 10, 4, appearance.accent, appearance.outline, scale);
        if ("human".equals(hero.family) && hero != Hero.FAITAN) {
            drawPart(copy, -14, -2, 5, 14, appearance.skin, appearance.outline, scale);
            drawPart(copy, 11, -2, 5, 14, appearance.skin, appearance.outline, scale);
        } else {
            drawPart(copy, -14, -2, 5, 14, appearance.primary, appearance.outline, scale);
            drawPart(copy, 11, -2, 5, 14, appearance.primary, appearance.outline, scale);
        }
        if (hero.type == AttackType.PROJECTILE) {
            drawPart(copy, 15, 0, 12, 4, appearance.weapon, appearance.outline, scale);
            drawPart(copy, 23, -2, 6, 8, appearance.accent, appearance.outline, scale);
        } else if (hero.type == AttackType.DASH) {
            drawPart(copy, 14, -4, 14, 3, appearance.weapon, appearance.outline, scale);
            drawPart(copy, 10, 6, 14, 3, appearance.weapon, appearance.outline, scale);
            drawPart(copy, -16, -10, 4, 18, appearance.secondary, appearance.outline, scale);
            drawPart(copy, -18, -14, 10, 4, appearance.glow, appearance.outline, scale);
        } else {
            drawPart(copy, 14, 2, 10, 3, appearance.weapon, appearance.outline, scale);
            drawPart(copy, 18, -1, 6, 8, appearance.glow, appearance.outline, scale);
        }
        if ("robot".equals(hero.family)) {
            drawRobotFace(copy, appearance, scale);
        } else {
            drawHumanFace(copy, appearance, scale);
        }
        copy.dispose();
    }

    static void drawHumanFace(Graphics2D g2, Appearance appearance, int scale) {
        drawPart(g2, -7, -23, 16, 15, appearance.skin, appearance.outline, scale);
        drawPart(g2, -8, -25, 18, 6, appearance.hair, appearance.outline, scale);
        drawPart(g2, -9, -23, 4, 10, appearance.hair, appearance.outline, scale);
        drawPart(g2, 7, -22, 3, 8, appearance.hair, appearance.outline, scale);
        drawPart(g2, -7, -16, 16, 5, appearance.accent, appearance.outline, scale);
        drawPart(g2, -4, -14, 2, 2, new Color(15, 19, 33), appearance.outline, scale);
        drawPart(g2, 2, -14, 2, 2, new Color(15, 19, 33), appearance.outline, scale);
        drawPart(g2, -1, -12, 1, 2, new Color(196, 143, 118), appearance.outline, scale);
        drawPart(g2, -2, -9, 5, 1, new Color(154, 77, 87), appearance.outline, scale);
    }

    static void drawRobotFace(Graphics2D g2, Appearance appearance, int scale) {
        drawPart(g2, -8, -23, 18, 15, appearance.primary, appearance.outline, scale);
        drawPart(g2, -6, -18, 14, 4, appearance.glow, appearance.outline, scale);
        drawPart(g2, -3, -17, 3, 2, Color.WHITE, appearance.outline, scale);
        drawPart(g2, 2, -17, 3, 2, Color.WHITE, appearance.outline, scale);
        drawPart(g2, -2, -11, 6, 2, appearance.accent, appearance.outline, scale);
    }

    static void drawPart(Graphics2D g2, int x, int y, int width, int height, Color fill, Color outline, int scale) {
        g2.setColor(outline);
        g2.fillRect((x - 1) * scale, (y - 1) * scale, (width + 2) * scale, (height + 2) * scale);
        g2.setColor(fill);
        g2.fillRect(x * scale, y * scale, width * scale, height * scale);
    }
}
