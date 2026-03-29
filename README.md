diouf@mouhamed-diouf:~/Documents/dioufsculpteur$ sudo mysql
[sudo] Mot de passe de diouf : 
Welcome to the MySQL monitor.  Commands end with ; or \g.
Your MySQL connection id is 38
Server version: 8.0.45-0ubuntu0.24.04.1 (Ubuntu)

Copyright (c) 2000, 2026, Oracle and/or its affiliates.

Oracle is a registered trademark of Oracle Corporation and/or its
affiliates. Other names may be trademarks of their respective
owners.

Type 'help;' or '\h' for help. Type '\c' to clear the current input statement.

mysql> CREATE DATABASE diouf_sculpteur_db
    -> ;
ERROR 1007 (HY000): Can't create database 'diouf_sculpteur_db'; database exists
mysql> exit
Bye
diouf@mouhamed-diouf:~/Documents/dioufsculpteur$ cd backend/
diouf@mouhamed-diouf:~/Documents/dioufsculpteur/backend$ mvn spring-boot:run
[INFO] Scanning for projects...
[INFO]                                                                         
[INFO] ------------------------------------------------------------------------
[INFO] Building diouf-sculpteur-backend 0.0.1-SNAPSHOT
[INFO] ------------------------------------------------------------------------
[INFO] 
[INFO] >>> spring-boot-maven-plugin:3.2.12:run (default-cli) > test-compile @ backend >>>
[INFO] 
[INFO] --- maven-resources-plugin:3.3.1:resources (default-resources) @ backend ---
[INFO] Copying 1 resource from src/main/resources to target/classes
[INFO] Copying 0 resource from src/main/resources to target/classes
[INFO] 
[INFO] --- maven-compiler-plugin:3.11.0:compile (default-compile) @ backend ---
[INFO] Nothing to compile - all classes are up to date
[INFO] 
[INFO] --- maven-resources-plugin:3.3.1:testResources (default-testResources) @ backend ---
[INFO] skip non existing resourceDirectory /home/diouf/Documents/dioufsculpteur/backend/src/test/resources
[INFO] 
[INFO] --- maven-compiler-plugin:3.11.0:testCompile (default-testCompile) @ backend ---
[INFO] Nothing to compile - all classes are up to date
[INFO] 
[INFO] <<< spring-boot-maven-plugin:3.2.12:run (default-cli) < test-compile @ backend <<<
[INFO] 
[INFO] --- spring-boot-maven-plugin:3.2.12:run (default-cli) @ backend ---
[INFO] Attaching agents: []

  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::               (v3.2.12)

2026-03-29T21:19:42.117Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] c.d.s.backend.BackendApplication         : Starting BackendApplication using Java 21.0.10 with PID 1248398 (/home/diouf/Documents/dioufsculpteur/backend/target/classes started by diouf in /home/diouf/Documents/dioufsculpteur/backend)
2026-03-29T21:19:42.120Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] c.d.s.backend.BackendApplication         : No active profile set, falling back to 1 default profile: "default"
2026-03-29T21:19:42.857Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] .s.d.r.c.RepositoryConfigurationDelegate : Bootstrapping Spring Data JPA repositories in DEFAULT mode.
2026-03-29T21:19:42.918Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] .s.d.r.c.RepositoryConfigurationDelegate : Finished Spring Data repository scanning in 52 ms. Found 2 JPA repository interfaces.
2026-03-29T21:19:43.508Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] o.s.b.w.embedded.tomcat.TomcatWebServer  : Tomcat initialized with port 8080 (http)
2026-03-29T21:19:43.527Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] o.apache.catalina.core.StandardService   : Starting service [Tomcat]
2026-03-29T21:19:43.527Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] o.apache.catalina.core.StandardEngine    : Starting Servlet engine: [Apache Tomcat/10.1.33]
2026-03-29T21:19:43.581Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] o.a.c.c.C.[Tomcat].[localhost].[/]       : Initializing Spring embedded WebApplicationContext
2026-03-29T21:19:43.583Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] w.s.c.ServletWebServerApplicationContext : Root WebApplicationContext: initialization completed in 1393 ms
2026-03-29T21:19:43.755Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] o.hibernate.jpa.internal.util.LogHelper  : HHH000204: Processing PersistenceUnitInfo [name: default]
2026-03-29T21:19:43.806Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] org.hibernate.Version                    : HHH000412: Hibernate ORM core version 6.4.10.Final
2026-03-29T21:19:43.838Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] o.h.c.internal.RegionFactoryInitiator    : HHH000026: Second-level cache disabled
2026-03-29T21:19:44.065Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] o.s.o.j.p.SpringPersistenceUnitInfo      : No LoadTimeWeaver setup: ignoring JPA class transformer
2026-03-29T21:19:44.093Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] com.zaxxer.hikari.HikariDataSource       : HikariPool-1 - Starting...
2026-03-29T21:19:44.469Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] com.zaxxer.hikari.pool.HikariPool        : HikariPool-1 - Added connection com.mysql.cj.jdbc.ConnectionImpl@7c3c453b
2026-03-29T21:19:44.472Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] com.zaxxer.hikari.HikariDataSource       : HikariPool-1 - Start completed.
2026-03-29T21:19:45.518Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] o.h.e.t.j.p.i.JtaPlatformInitiator       : HHH000489: No JTA platform available (set 'hibernate.transaction.jta.platform' to enable JTA platform integration)
2026-03-29T21:19:45.648Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] j.LocalContainerEntityManagerFactoryBean : Initialized JPA EntityManagerFactory for persistence unit 'default'
2026-03-29T21:19:45.941Z  WARN 1248398 --- [diouf-sculpteur-backend] [           main] JpaBaseConfiguration$JpaWebConfiguration : spring.jpa.open-in-view is enabled by default. Therefore, database queries may be performed during view rendering. Explicitly configure spring.jpa.open-in-view to disable this warning
2026-03-29T21:19:46.228Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] o.s.s.web.DefaultSecurityFilterChain     : Will secure any request with [org.springframework.security.web.session.DisableEncodeUrlFilter@1c80f8dd, org.springframework.security.web.context.request.async.WebAsyncManagerIntegrationFilter@51b2b3e6, org.springframework.security.web.context.SecurityContextHolderFilter@1fd77205, org.springframework.security.web.header.HeaderWriterFilter@52a9db63, org.springframework.web.filter.CorsFilter@20e7152a, org.springframework.security.web.authentication.logout.LogoutFilter@78e34499, org.springframework.security.web.authentication.www.BasicAuthenticationFilter@7747571c, org.springframework.security.web.savedrequest.RequestCacheAwareFilter@288915a1, org.springframework.security.web.servletapi.SecurityContextHolderAwareRequestFilter@16e3d6d0, org.springframework.security.web.authentication.AnonymousAuthenticationFilter@202fd4c4, org.springframework.security.web.access.ExceptionTranslationFilter@45a4587d, org.springframework.security.web.access.intercept.AuthorizationFilter@7e1ce99c]
2026-03-29T21:19:46.461Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] o.s.b.w.embedded.tomcat.TomcatWebServer  : Tomcat started on port 8080 (http) with context path ''
2026-03-29T21:19:46.473Z  INFO 1248398 --- [diouf-sculpteur-backend] [           main] c.d.s.backend.BackendApplication         : Started BackendApplication in 4.766 seconds (process running for 5.115)


******************
******************

diouf@mouhamed-diouf:~/Documents/dioufsculpteur/frontend$ npm start

> frontend@0.0.0 start
> ng serve

Initial chunk files | Names         |  Raw size
main.js             | main          | 105.23 kB | 
styles.css          | styles        |  96 bytes | 

                    | Initial total | 105.32 kB

Application bundle generation complete. [5.008 seconds] - 2026-03-29T21:23:26.999Z

Watch mode enabled. Watching for file changes...
NOTE: Raw file sizes do not reflect development server per-request transformations.
  ➜  Local:   http://localhost:4200/
  ➜  press h + enter to show help


******************
******************

Mais la page http://localhost:4200/ est totalement blanche

Voici la console:

[vite] connecting... client:733:9
[vite] connected. client:827:12
Error: NG0908: In this configuration Angular requires Zone.js
    Angular 11
    <anonymous> main.ts:5
main.ts:6:27
    <anonyme> main.ts:6
    (Asynchrone : promise callback)
    <anonyme> main.ts:6