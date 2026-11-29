# Livrable 6 — Démonstration et lieu des changements

Durée visée : cinq à dix minutes. Commande : npm run dev, puis http://localhost:3000/desk. La page d’accueil mène à ce bureau. Le terminal ouvre sur Reeves. Les trois boutons de personne envoient x-actor-id et x-actor-role.

## Parcours du bureau

- Reeves lit. La plaque indique que le commis ne voit que ses dossiers et que les notes sont masquées. REQ-1104, ouvert par officer-4, n’apparaît pas. REQ-1055, à lui, s’ouvre ; la lecture API porte internalNotes à null.
- Hale prend et avance. Sur un dossier NEW, par exemple REQ-1042, « Take this file » appelle PATCH /assign. « Start the log » passe à IN_PROGRESS. « Mark contained » passe à RESOLVED.
- Cole scelle. Sur REQ-1071, déjà RESOLVED, « Seal this file » envoie CLOSED. Hale n’a pas ce bouton.
- Dossier scellé. REQ-0991 est déjà CLOSED. Reeves et Hale voient la carte et la mention de sceau, sans lien d’ouverture. Un GET direct répond 403. Cole ouvre le dossier et voit la note.
- Dépôt coupé. « Cut recorder » envoie POST /api/dev/persistence avec unavailable à true. La liste répond 503 et le bureau retire les cartes. « Restore vault link » remet unavailable à false.

## Séquence création jusqu’à clôture

![Séquence d’une demande](diagrammes/parcours-demande.png)

_Figure 1. Création, avancement, clôture, lecture refusée, échec de persistance._

Les boutons du bureau fabriquent une clé nouvelle à chaque clic : desk-{id}-{état}-{horodatage}. Les scénarios de clé stable ci-dessous utilisent l’API, pas un double clic.

## Scénario 1 — Le service de persistance devient indisponible

Déjà en place. Le changement, s’il fallait ajuster le comportement, toucherait d’abord InMemoryRequestRepository.setUnavailable et la méthode fail. Les cas d’utilisation ne font que propager PERSISTENCE. map-result-to-response.ts traduit ce code en 503. L’écran est dans app/desk/page.tsx et dans request-detail-client.tsx. La bascule de démo est app/api/dev/persistence/route.ts. Le domaine ne change pas. Le test est « persistence failure », plus le mapping 503.

Démonstration : POST /api/dev/persistence, corps {"unavailable": true}, puis GET /api/requests avec les en-têtes de Hale. Réponse 503, message « Persistence adapter is unavailable ». Remettre unavailable à false.

## Scénario 2 — Une commande est reçue deux fois

Déjà en place, pour ChangeRequestStatus seulement. Le lieu de la règle est src/application/use-cases/change-request-status.ts. Le stockage est InMemoryIdempotencyStore. Le handler vérifie la présence de la clé. Pour durcir la règle, on remplace l’adaptateur, pas le domaine. Le test existant est « idempotent replay ». Un test de CONFLICT, même clé et autre new_status, s’ajouterait dans le même fichier.

Démonstration, Hale, sur REQ-1048, déjà ASSIGNED. Premier PATCH /api/requests/REQ-1048/status avec new_status IN_PROGRESS et une clé fixe. Second PATCH identique : 200, même updatedAt, un seul passage d’état. Troisième PATCH, même clé, new_status RESOLVED : 409 CONFLICT.

## Scénario 3 — Un agent ferme trop tôt une demande IN_PROGRESS

Déjà refusé. Hale n’a pas le bouton. S’il envoie quand même CLOSED, par exemple sur REQ-1055, StaticRoleAuthorizationAdapter refuse CLOSE_REQUEST. Réponse 403, « Not allowed to change status ». Le domaine n’est pas atteint. Si la règle devenait « l’agent peut clôturer », le changement serait dans can() de cet adaptateur, puis dans le bouton de app/desk/page.tsx. La flèche RESOLVED vers CLOSED resterait dans ServiceRequest. Le test « supervisor only close » devrait être réécrit. À l’inverse, Cole qui envoie CLOSED depuis IN_PROGRESS reçoit 409 : c’est la table de transition, dans le domaine, pas le rôle.

## Scénario 4 — L’interface reçoit un champ supplémentaire

Comportement actuel : les handlers ne lisent que les champs publiés. Un champ priority, ou actor_id sur le changement d’état, est ignoré. Il n’entre pas dans le cas d’utilisation et n’est pas stocké. Pour le rejeter, le changement reste dans l’adaptateur HTTP : app/api/requests/route.ts pour la création, app/api/requests/[id]/status/route.ts pour l’état. Réponse proposée : 400 avant l’appel du cas d’utilisation. Le domaine, les ports et les adaptateurs de sortie restent stables, parce que le champ n’appartient pas au contrat. Un test de route, ou un petit validateur appelé par la route, suffirait. Persister le champ serait un autre contrat : il traverserait alors ServiceRequest, le dépôt et l’écran. Ce n’est pas le comportement actuel.

Démonstration : POST /api/requests par Reeves avec title, description, category et un champ priority. La réponse 200 ne contient pas priority.

## Scénario 5 — Masquer les notes pour un rôle

Déjà fait pour EMPLOYEE. GetServiceRequest met internalNotes à null lorsque l’acteur ne peut pas ADD_INTERNAL_NOTE. ListServiceRequests vide le tableau lorsque le rôle est EMPLOYEE. Les deux endroits doivent bouger ensemble si un autre rôle doit être masqué : le port d’autorisation pour la décision, et le filtre en dur de la liste, qui teste aujourd’hui le rôle plutôt que can(). L’écran du bureau affiche une mention de notes masquées pour le commis et la dernière note pour les autres. Le test est « hides internal notes from employee ».

Démonstration : Reeves ouvre REQ-1055, notes absentes. Hale ouvre le même dossier et lit la note d’analyste. Cole ouvre REQ-0991, clos, et lit la note de scellement. Reeves et Hale, sur ce même identifiant, reçoivent 403.

## Ce qui ne devrait pas bouger

Pour ces cinq demandes, le domaine ne change que si la table d’états change (scénario 3, côté saut illégal). L’écran ne devient pas le lieu de la règle. Le contrat public change seulement si l’on décide de rejeter un champ ou d’en accepter un nouveau (scénario 4). Les tests cités accompagnent la règle : on les ajuste dans le même geste, pas après coup.
