import json,sys
# (id, nombre, categoría, minutos, porciones, [(alimento de la base, gramos totales)], [pasos])
R=[]
def r(*a):R.append(a)
S='Sal, pimienta y especias a gusto.'

# ---------- DESAYUNOS ----------
r('r01','Avena proteica con plátano','Desayuno',5,1,[('Avena en hojuelas',50),('Leche semidescremada (Colun/Soprole)',200),('Proteína whey en polvo',30),('Plátano',100),('Semillas de chía',10)],
 ['Calienta la leche con la avena 3 minutos, revolviendo.','Retira del fuego y deja entibiar 1 minuto.','Mezcla la proteína en polvo hasta que no queden grumos.','Sirve con el plátano en rodajas y la chía.'])
r('r02','Huevos revueltos con espinaca y queso','Desayuno',10,1,[('Huevo entero',150),('Clara de huevo',100),('Espinaca cocida',80),('Queso mozzarella',30),('Aceite de oliva',5),('Pan de molde integral',60)],
 ['Bate los huevos con las claras.','Saltea la espinaca 1 minuto en el aceite.','Agrega los huevos y revuelve a fuego bajo hasta cuajar.','Suma el queso al final y sirve con el pan tostado.'])
r('r03','Tostadas con palta y huevo','Desayuno',10,1,[('Pan de molde integral',90),('Palta',70),('Huevo entero',100),('Clara de huevo',66),('Tomate',60)],
 ['Tuesta el pan.','Cocina el huevo y las claras en un sartén antiadherente.','Aplasta la palta sobre las tostadas.','Agrega el tomate en rodajas y el huevo encima.'])
r('r04','Yogur griego con granola y frutas','Desayuno',5,1,[('Yogur griego 0% grasa',250),('Granola',40),('Arándanos',80),('Frutillas',80),('Miel',10)],
 ['Pon el yogur en un bowl.','Agrega las frutas picadas.','Termina con la granola y la miel.'])
r('r05','Panqueques de avena y plátano','Desayuno',20,2,[('Avena en hojuelas',100),('Plátano',200),('Huevo entero',200),('Proteína whey en polvo',60),('Leche descremada (Colun/Soprole)',100),('Aceite vegetal',10)],
 ['Muele la avena en la juguera o licuadora.','Agrega plátano, huevos, proteína y leche; licúa hasta que quede una masa lisa.','Cocina cucharones de masa en sartén con un poco de aceite, 2 minutos por lado.','Sirve 1 porción por persona, con fruta si quieres.'])
r('r06','Omelette de champiñones y jamón de pavo','Desayuno',15,1,[('Huevo entero',150),('Champiñones',100),('Jamón de pavo',50),('Queso cottage',60),('Aceite de oliva',5),('Pan de molde integral',60)],
 ['Saltea los champiñones en el aceite hasta que suelten el agua.','Agrega el jamón picado.','Vierte los huevos batidos y cocina tapado a fuego bajo.','Rellena con el cottage, dobla y sirve con pan tostado.'])
r('r07','Pudín de chía con proteína','Desayuno',5,1,[('Semillas de chía',40),('Leche semidescremada (Colun/Soprole)',250),('Proteína whey en polvo',30),('Frutillas',100),('Miel',10)],
 ['Mezcla la leche con la proteína hasta disolver.','Agrega la chía y la miel, revuelve bien.','Refrigera al menos 4 horas o toda la noche.','Sirve con las frutillas picadas. Tiempo de reposo aparte.'])
r('r08','Bowl de quesillo con manzana y nueces','Desayuno',5,1,[('Quesillo',230),('Manzana',150),('Nueces',20),('Miel',10),('Avena en hojuelas',30)],
 ['Desmenuza el quesillo en un bowl.','Agrega la manzana en cubos y la avena.','Termina con nueces picadas y miel.'])

# ---------- ONCES ----------
r('r09','Marraqueta con palta, pavo y quesillo','Once',8,1,[('Marraqueta',100),('Palta',60),('Jamón de pavo',60),('Huevo entero',50),('Quesillo',50)],
 ['Cocina el huevo duro o frito.','Abre la marraqueta y unta la palta.','Agrega el jamón, el quesillo y el huevo.','Cierra y sirve.'])
r('r10','Sándwich de atún con yogur y apio','Once',8,1,[('Pan de molde integral',90),('Atún en agua (lata)',100),('Yogur griego 0% grasa',50),('Apio',30),('Tomate',60),('Lechuga',20)],
 ['Escurre el atún y mézclalo con el yogur y el apio picado fino.','Tuesta el pan si quieres.','Arma el sándwich con lechuga, tomate y la mezcla de atún.'])
r('r11','Tostadas con quesillo, tomate y jamón de pavo','Once',8,1,[('Pan de molde integral',90),('Quesillo',150),('Tomate',100),('Aceite de oliva',5),('Jamón de pavo',40)],
 ['Tuesta el pan.','Unta el quesillo y agrega el jamón.','Cubre con el tomate en rodajas y un hilo de aceite.','Agrega orégano. '+S])
r('r12','Wrap de pollo y palta','Once',10,1,[('Tortilla de trigo',90),('Pechuga de pollo cocida sin piel',120),('Palta',50),('Lechuga',30),('Tomate',60),('Yogur natural sin azúcar',30)],
 ['Desmenuza el pollo cocido.','Calienta las tortillas 20 segundos por lado.','Unta yogur y palta, agrega pollo y verduras.','Enrolla bien apretado y corta por la mitad.'])
r('r13','Pan pita con hummus y pavo','Once',8,1,[('Pan pita',120),('Hummus',60),('Pechuga de pavo cocida',100),('Pepino',60),('Tomate',60)],
 ['Abre el pan pita por un lado.','Unta el hummus por dentro.','Rellena con el pavo, el pepino y el tomate en rodajas.'])
r('r14','Barros Luco liviano','Once',10,1,[('Marraqueta',100),('Lomo liso cocido',100),('Queso mozzarella',40),('Tomate',60)],
 ['Corta el lomo cocido en láminas finas y caliéntalo en el sartén.','Abre la marraqueta y agrega el lomo y el queso.','Lleva al horno o sartén tapado hasta que el queso se derrita.','Agrega el tomate y sirve.'])

# ---------- SNACKS ----------
r('r15','Batido de proteína con plátano y avena','Snack',5,1,[('Leche descremada (Colun/Soprole)',300),('Proteína whey en polvo',30),('Plátano',100),('Avena en hojuelas',20),('Mantequilla de maní',10)],
 ['Pon todos los ingredientes en la juguera.','Licúa 1 minuto hasta que quede liso.','Sirve frío.'])
r('r16','Skyr con frutillas y chía','Snack',3,1,[('Skyr / yogur alto en proteína',250),('Frutillas',100),('Semillas de chía',10),('Miel',5)],
 ['Pon el skyr en un bowl.','Agrega las frutillas picadas, la chía y la miel.'])
r('r17','Huevos duros con palta y tomate','Snack',15,1,[('Huevo entero',150),('Palta',60),('Pan de molde integral',30),('Tomate',60)],
 ['Cocina los huevos 10 minutos en agua hirviendo y enfríalos.','Pela y corta por la mitad.','Sirve con palta aplastada sobre el pan y el tomate. '+S])
r('r18','Queso cottage con durazno y almendras','Snack',3,1,[('Queso cottage',200),('Durazno',120),('Almendras',15)],
 ['Pon el cottage en un bowl.','Agrega el durazno en cubos.','Termina con las almendras picadas.'])
r('r19','Barras de proteína caseras','Snack',20,8,[('Avena en hojuelas',150),('Proteína whey en polvo',120),('Mantequilla de maní',100),('Miel',60),('Leche descremada (Colun/Soprole)',80)],
 ['Mezcla todos los ingredientes hasta formar una masa pegajosa.','Presiona en un molde cubierto con papel y refrigera 2 horas.','Corta en 8 barras. Duran 5 días en el refrigerador.'])
r('r20','Galletas de arroz con atún y palta','Snack',5,1,[('Galletas de arroz',36),('Atún en agua (lata)',80),('Palta',40)],
 ['Aplasta la palta y úntala sobre las galletas.','Cubre con el atún escurrido.','Agrega limón. '+S])

# ---------- ALMUERZOS ----------
r('r21','Pollo al horno con arroz y brócoli','Almuerzo',40,1,[('Pechuga de pollo cruda',170),('Arroz blanco cocido',200),('Brócoli cocido',150),('Aceite de oliva',8),('Ajo',3)],
 ['Marina el pollo con ajo, aceite y limón 10 minutos. '+S,'Hornea a 200 °C por 25 minutos.','Cuece el brócoli al vapor 5 minutos.','Sirve con el arroz.'])
r('r22','Cazuela de vacuno liviana','Almuerzo',45,2,[('Posta negra cocida',240),('Papa cocida',300),('Zapallo camote cocido',200),('Choclo cocido',160),('Porotos verdes cocidos',100),('Arroz blanco cocido',100),('Caldo de pollo',600)],
 ['Calienta el caldo y agrega la posta ya cocida en trozos.','Suma las papas y el zapallo en trozos, cocina 10 minutos.','Agrega choclo, porotos verdes y arroz; cocina 5 minutos más.','Sirve caliente con cilantro. '+S])
r('r23','Lentejas con pavo molido','Almuerzo',30,2,[('Lentejas cocidas',500),('Pavo molido cocido',150),('Zanahoria',100),('Cebolla',100),('Aceite vegetal',10),('Puré de tomate',100)],
 ['Sofríe la cebolla y la zanahoria picadas en el aceite.','Agrega el pavo molido y el puré de tomate, 5 minutos.','Suma las lentejas cocidas y un chorro de agua; cocina 10 minutos.','Sirve caliente. '+S])
r('r24','Tallarines con boloñesa de pavo','Almuerzo',30,2,[('Fideos crudos',160),('Pavo molido cocido',250),('Puré de tomate',150),('Cebolla',80),('Zanahoria',60),('Aceite vegetal',10),('Queso parmesano',20)],
 ['Cuece los fideos en agua con sal.','Sofríe cebolla y zanahoria picadas; agrega el pavo y el puré de tomate.','Cocina la salsa 10 minutos.','Mezcla con los fideos y termina con el parmesano.'])
r('r25','Arroz con pollo y verduras','Almuerzo',40,2,[('Arroz blanco crudo',120),('Pechuga de pollo cruda',360),('Arvejas cocidas',100),('Zanahoria',100),('Pimentón rojo',100),('Cebolla',80),('Aceite vegetal',15)],
 ['Sofríe cebolla, zanahoria y pimentón en cubitos.','Agrega el pollo en trozos y dora 5 minutos.','Suma el arroz y 300 ml de agua caliente; tapa y cocina 15 minutos.','Agrega las arvejas, deja reposar 5 minutos. '+S])
r('r26','Ensalada de garbanzos y atún','Almuerzo',10,2,[('Garbanzos cocidos',330),('Atún en agua (lata)',240),('Tomate',200),('Pepino',150),('Cebolla',50),('Aceite de oliva',20),('Limón',40)],
 ['Escurre los garbanzos y el atún.','Pica el tomate, el pepino y la cebolla.','Mezcla todo con el aceite y el limón. '+S])
r('r27','Merluza al horno con papas y ensalada','Almuerzo',35,1,[('Merluza cocida',190),('Papa cocida',250),('Tomate',100),('Lechuga',50),('Aceite de oliva',10),('Limón',20)],
 ['Pon la merluza sobre una fuente con limón y la mitad del aceite.','Hornea a 180 °C por 15 minutos (o hasta que se desmenuce).','Sirve con las papas cocidas y la ensalada aliñada con el resto del aceite. '+S])
r('r28','Lomo salteado con quinoa','Almuerzo',20,1,[('Lomo liso cocido',120),('Quinoa cocida',200),('Pimentón rojo',80),('Zapallo italiano',100),('Aceite de oliva',8),('Salsa de soya',10)],
 ['Corta el lomo cocido en tiras.','Saltea pimentón y zapallo italiano en el aceite 4 minutos.','Agrega el lomo y la salsa de soya.','Sirve sobre la quinoa.'])
r('r29','Hamburguesas caseras con ensalada','Almuerzo',25,2,[('Carne molida de vacuno cruda',300),('Huevo entero',50),('Cebolla',40),('Pan de hamburguesa',120),('Tomate',120),('Lechuga',40),('Queso gauda',40)],
 ['Mezcla la carne con el huevo y la cebolla rallada. '+S,'Forma 2 hamburguesas y cocina 4 minutos por lado.','Arma el pan con lechuga, tomate, queso y la hamburguesa.'])
r('r30','Pastel de papas con pavo','Almuerzo',45,2,[('Pavo molido cocido',220),('Papa cocida',500),('Cebolla',100),('Leche descremada (Colun/Soprole)',100),('Queso mozzarella',50),('Huevo entero',50),('Aceite vegetal',10)],
 ['Sofríe la cebolla en el aceite y agrega el pavo molido.','Aplasta las papas con la leche para hacer el puré.','Arma en una fuente: pavo, huevo duro picado y puré encima.','Cubre con queso y gratina 10 minutos. '+S])

# ---------- CENAS ----------
r('r31','Salmón al horno con camote y espárragos','Cena',30,1,[('Salmón crudo',150),('Camote cocido',200),('Espárragos',150),('Aceite de oliva',5),('Limón',20)],
 ['Pon el salmón y los espárragos en una bandeja con aceite y limón. '+S,'Hornea a 200 °C por 15 minutos.','Sirve con el camote cocido.'])
r('r32','Pollo salteado con verduras y arroz integral','Cena',25,1,[('Pechuga de pollo cruda',160),('Arroz integral cocido',150),('Zapallo italiano',100),('Brócoli crudo',100),('Zanahoria',60),('Aceite vegetal',8),('Salsa de soya',10)],
 ['Corta el pollo y las verduras en trozos pequeños.','Dora el pollo 5 minutos en el aceite.','Agrega las verduras y la salsa de soya; saltea 5 minutos.','Sirve sobre el arroz integral.'])
r('r33','Tortilla de verduras al horno','Cena',35,2,[('Huevo entero',300),('Clara de huevo',100),('Papa cocida',200),('Zapallo italiano',150),('Cebolla',80),('Queso cottage',100),('Aceite vegetal',10)],
 ['Saltea la cebolla y el zapallo italiano en cubos.','Bate los huevos y las claras; mezcla con las papas en rodajas, las verduras y el cottage. '+S,'Vierte en una fuente aceitada y hornea a 180 °C por 25 minutos.'])
r('r34','Camarones al ajillo con arroz','Cena',15,1,[('Camarones cocidos',170),('Arroz blanco cocido',180),('Ajo',6),('Aceite de oliva',10),('Limón',20),('Perejil fresco',5)],
 ['Dora el ajo laminado en el aceite sin quemarlo.','Agrega los camarones y saltea 2 minutos.','Termina con limón y perejil; sirve con el arroz. '+S])
r('r35','Tofu salteado con verduras y arroz','Cena',20,1,[('Tofu',300),('Arroz blanco cocido',150),('Brócoli cocido',120),('Zanahoria',60),('Salsa de soya',15),('Aceite vegetal',5),('Maní tostado',10)],
 ['Corta el tofu en cubos y dóralo en el aceite 5 minutos.','Agrega el brócoli y la zanahoria en tiras; saltea 4 minutos.','Suma la salsa de soya y el maní picado.','Sirve sobre el arroz.'])
r('r36','Ensalada tibia de lentejas con huevo y quesillo','Cena',15,1,[('Lentejas cocidas',250),('Huevo entero',100),('Quesillo',80),('Tomate',100),('Cebolla',40),('Aceite de oliva',8),('Rúcula',30)],
 ['Cocina el huevo duro y pícalo.','Calienta las lentejas cocidas.','Mezcla con tomate, cebolla picada y rúcula; aliña con aceite. '+S,'Termina con el quesillo desmenuzado.'])
r('r37','Pavo con puré de camote y brócoli','Cena',25,1,[('Pechuga de pavo cocida',130),('Camote cocido',150),('Brócoli cocido',120)],
 ['Aplasta el camote cocido para hacer el puré.','Calienta la pechuga de pavo en láminas.','Sirve con el brócoli al vapor. '+S])
r('r38','Sopa de pollo con verduras y fideos','Cena',40,2,[('Pechuga de pollo cruda',300),('Fideos crudos',80),('Zanahoria',100),('Papa cocida',200),('Zapallo italiano',150),('Apio',50),('Cebolla',80),('Caldo de pollo',1000)],
 ['Hierve el caldo con el pollo entero 15 minutos y desmenúzalo.','Agrega zanahoria, apio, cebolla y papa en cubos; cocina 10 minutos.','Suma los fideos y el zapallo italiano; cocina 8 minutos.','Devuelve el pollo y sirve. '+S])
r('r39','Berenjenas rellenas de carne','Cena',45,2,[('Berenjena',400),('Carne molida de vacuno cruda',300),('Salsa de tomate (envasada)',150),('Queso mozzarella',80),('Cebolla',80)],
 ['Corta las berenjenas por la mitad y hornéalas 15 minutos a 200 °C.','Sofríe la cebolla y la carne; agrega la salsa de tomate.','Vacía un poco la pulpa, rellena con la carne y cubre con queso.','Gratina 10 minutos. '+S])
r('r40','Ensalada de atún con papas y huevo','Cena',15,1,[('Atún en agua (lata)',100),('Papa cocida',200),('Huevo entero',100),('Porotos verdes cocidos',100),('Tomate',100),('Aceite de oliva',10),('Aceitunas',20)],
 ['Cuece las papas y el huevo; pícalos.','Mezcla con porotos verdes, tomate y aceitunas.','Agrega el atún escurrido y aliña con aceite y limón. '+S])

if __name__=='__main__':
    foods={x[0]:x for x in json.load(open('/home/claude/volt/foods.json',encoding='utf8'))}
    def rg(g,m,s):
        x=g/s*m
        return round(x) if x<=20 else int(x/5+0.5)*5
    rows=[];ok=0
    for id_,name,cat,mn,serv,ing,steps in R:
        t=[0,0,0,0,0]
        for n,g in ing:
            assert n in foods,(id_,n)
            f=foods[n];x=rg(g,1,serv);t[0]+=x*f[1]/100;t[1]+=x*f[2]/100;t[2]+=x*f[3]/100;t[3]+=x*f[4]/100;t[4]+=x
        rows.append((id_,name,cat,serv,round(t[0]),round(t[1]),round(t[2]),round(t[3]),round(t[4])))
        if 30<=t[1]<=50:ok+=1
    for x in rows:print(*x,sep=' | ')
    print('recetas',len(R),'con 30-50 g proteína:',ok)
    if len(sys.argv)>1:
        json.dump([[a,b,c,d,e,[list(i) for i in f],g] for a,b,c,d,e,f,g in R],open(sys.argv[1],'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
