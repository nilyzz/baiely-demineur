# Comptes, sauvegardes et classement mondial

Le site reste statique. Supabase fournit gratuitement le service Auth et la base Postgres dans les limites du plan Free. Les comptes utilisent un pseudo public unique et un PIN à quatre chiffres. Les statistiques sont enregistrées dans le profil Supabase associé au compte ; se déconnecter ne les supprime pas.

## Mise en service

1. Connecte-toi sur [supabase.com/dashboard](https://supabase.com/dashboard), crée une organisation si le tableau de bord te le demande, puis clique sur **New project**. Choisis l’organisation, un nom de projet, le plan **Free**, et une région en Europe proche de tes joueurs. Crée un mot de passe de base de données et conserve-le dans un gestionnaire de mots de passe : le site n’en a pas besoin.
2. Attends que le projet soit prêt, puis ouvre **Authentication > Sign In / Providers > Email** (le libellé peut aussi apparaître comme **Providers > Email**). Vérifie que le fournisseur Email et l’inscription sont activés, puis désactive **Confirm email**. Le jeu associe chaque pseudo à une adresse technique générée sur le domaine du projet Supabase : aucune adresse réelle n’est demandée ni utilisable pour récupérer un compte.
3. Ouvre **SQL Editor > New query**. Depuis le projet du site, copie tout le contenu de `supabase/world_leaderboard.sql`, colle-le dans la requête, puis clique **Run** une seule fois. La requête crée les profils, l’unicité des pseudos, les règles d’accès et le classement.
4. Récupère le **Project URL** et la clé **Publishable** dans la fenêtre **Connect** du projet, ou dans **Settings > API Keys**. La clé Publishable commence généralement par `sb_publishable_`.
5. Dans `baiely_config.js`, colle le Project URL dans `url` et la clé Publishable dans `publishableKey`, puis enregistre le fichier.
6. Publie la version mise à jour du site en HTTPS. GitHub Pages peut héberger gratuitement un site statique si le dépôt est public ; le code du site sera alors visible par tout le monde.

Après la publication, crée un compte avec un pseudo inédit et un PIN, déconnecte-toi, puis reconnecte-toi pour vérifier la sauvegarde des stats. Le classement s’active quand un compte atteint **Démineur Top** et y gagne une partie.

La clé Publishable est faite pour le navigateur. N’utilise jamais le mot de passe de base de données, une clé **Secret** ou `service_role` dans `baiely_config.js`. La base applique des règles RLS : chaque compte ne peut lire et modifier que ses propres statistiques. Le classement expose les pseudos et les meilleurs temps.

Les pseudos sont uniques sans tenir compte des majuscules ou minuscules. Ils peuvent contenir de 1 à 16 lettres sans accent, chiffres, tirets ou `_`. Le premier compte utilisé sur un navigateur récupère ses statistiques locales existantes. Ensuite, chaque compte reçoit ses propres statistiques synchronisées ; changer de compte charge les données de l’autre compte.

Si tu avais déjà exécuté l’ancien SQL du classement avant d’ajouter les comptes, le nouveau script archive l’ancienne table de scores anonymes et crée le classement lié aux comptes. Les anciens scores anonymes ne sont pas transférables à un compte.

## À propos du PIN

Le PIN n’est jamais enregistré en clair : Supabase Auth le traite comme un mot de passe. Mais quatre chiffres ne font que 10 000 combinaisons. Ce système convient à des statistiques de jeu, pas à des données sensibles. N’utilise pas ton PIN bancaire ou celui de ton téléphone.

Il n’y a pas d’adresse e-mail de récupération. Si tu oublies le PIN, tu ne pourras pas récupérer le compte. Le PIN ne devrait pas être réutilisé ailleurs.

Le plan gratuit inclut actuellement 50 000 utilisateurs actifs par mois et 500 Mo de base de données, sans sauvegardes automatiques. Supabase peut mettre un projet en pause après une semaine de faible activité ; il faut alors le reprendre manuellement depuis le tableau de bord Supabase. Vérifie les quotas et les règles du plan avant une mise en ligne publique.

Le classement est une première version sans serveur de jeu dédié. Un joueur motivé peut modifier son navigateur ou appeler l’API lui-même pour envoyer un temps falsifié ; le classement ne doit donc pas être considéré comme anti-triche.
