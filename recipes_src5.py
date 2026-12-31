import json,sys
sys.path.insert(0,'/home/claude/tools')
import recipes_src as T1, recipes_src2 as T2, recipes_src3 as T3, recipes_src4 as T4
R=[]
def r(*a):R.append(a)
S='Sal, pimienta y especias a gusto.'
# Desayunos r161-r168
r('r161','Huevos en salsa de tomate con quesillo','Desayuno',15,1,[('Huevo entero',150),('Salsa de tomate (envasada)',120),('Quesillo',60),('Pimentón rojo',50),('Pan de molde integral',60)],
 ['Calienta la salsa de tomate con el pimentón picado 4 minutos.','Haz huecos y agrega los huevos; tapa 5 minutos. '+S,'Termina con el quesillo y sirve con pan tostado.'])
r('r162','Avena con skyr y arándanos','Desayuno',8,1,[('Avena en hojuelas',50),('Leche descremada (Colun/Soprole)',150),('Skyr / yogur alto en proteína',200),('Arándanos',80)],
 ['Cocina la avena con la leche 3 minutos.','Deja entibiar y agrega el skyr.','Sirve con los arándanos.'])
r('r163','Tostadas de plátano y maní con huevo','Desayuno',10,1,[('Pan de molde integral',90),('Mantequilla de maní',15),('Plátano',80),('Huevo entero',150)],
 ['Tuesta el pan y unta la mantequilla de maní.','Agrega el plátano en rodajas.','Acompaña con los huevos cocidos a tu gusto.'])
r('r164','Smoothie de cacao, avena y skyr','Desayuno',5,1,[('Skyr / yogur alto en proteína',200),('Leche descremada (Colun/Soprole)',200),('Avena en hojuelas',30),('Cacao en polvo (sin azúcar)',8),('Plátano',80)],
 ['Licúa todo 1 minuto.','Sirve frío.'])
r('r165','Revuelto de claras con jamón y palta','Desayuno',10,1,[('Clara de huevo',200),('Huevo entero',50),('Jamón de pavo',60),('Palta',40),('Pan de molde integral',60)],
 ['Revuelve claras y huevo en sartén antiadherente.','Agrega el jamón picado al final. '+S,'Sirve con la palta aplastada sobre el pan tostado.'])
r('r166','Cuscús dulce con yogur griego y mango','Desayuno',10,1,[('Cuscús cocido',150),('Yogur griego 0% grasa',250),('Mango',80),('Almendras',15),('Miel',8)],
 ['Mezcla el cuscús tibio con el yogur.','Agrega el mango en cubos y las almendras picadas.','Termina con la miel.'])
r('r167','Hotcakes de avena y ricotta','Desayuno',20,1,[('Avena en hojuelas',50),('Huevo entero',100),('Ricotta',80),('Leche descremada (Colun/Soprole)',60),('Arándanos',60),('Aceite vegetal',5)],
 ['Licúa avena, huevo, ricotta y leche hasta una masa lisa.','Cocina 3 hotcakes en sartén con el aceite, 2 minutos por lado.','Sirve con los arándanos.'])
r('r168','Sándwich de desayuno con huevo, pavo y queso','Desayuno',10,1,[('Pan de hamburguesa',90),('Huevo entero',100),('Jamón de pavo',50),('Queso mozzarella',25)],
 ['Cocina el huevo en sartén antiadherente.','Calienta el pan con el queso hasta que se derrita.','Arma con el huevo y el jamón.'])
# Onces r169-r174
r('r169','Tostadas de palta y salmón','Once',8,1,[('Pan de molde integral',90),('Salmón cocido',100),('Palta',40),('Limón',10)],
 ['Tuesta el pan.','Aplasta la palta con limón y unta.','Cubre con el salmón desmenuzado. '+S])
r('r170','Sándwich de pollo y palta en pan de centeno','Once',8,1,[('Pan de centeno',90),('Pechuga de pollo cocida sin piel',110),('Palta',40),('Tomate',60)],
 ['Desmenuza el pollo.','Arma el sándwich con la palta aplastada y el tomate.'])
r('r171','Tortilla de rescoldo con atún y tomate','Once',8,1,[('Tortilla de rescoldo',100),('Atún en agua (lata)',100),('Tomate',60),('Cebolla',20),('Yogur natural sin azúcar',30)],
 ['Calienta la tortilla.','Mezcla el atún escurrido con cebolla picada y yogur. '+S,'Rellena con la mezcla y el tomate.'])
r('r172','Pan amasado con quesillo y jamón de pavo','Once',5,1,[('Pan amasado',90),('Quesillo',120),('Jamón de pavo',70),('Tomate',50)],
 ['Abre el pan amasado.','Rellena con quesillo, jamón y tomate.'])
r('r173','Wrap de pavo, hummus y rúcula','Once',8,1,[('Tortilla de trigo',90),('Pechuga de pavo cocida',100),('Hummus',40),('Rúcula',20)],
 ['Unta el hummus en la tortilla.','Agrega el pavo y la rúcula y enrolla.'])
r('r174','Sándwich de cottage y pollo','Once',8,1,[('Pan de molde integral',90),('Queso cottage',100),('Pechuga de pollo cocida sin piel',80),('Tomate',60)],
 ['Mezcla el cottage con el pollo desmenuzado. '+S,'Rellena el pan con la mezcla y el tomate.'])
# Snacks r175-r180
r('r175','Yogur griego con berries y chía','Snack',3,1,[('Yogur griego 0% grasa',300),('Mix de berries congelados',100),('Semillas de chía',8)],
 ['Pon el yogur en un bowl.','Agrega los berries y la chía.'])
r('r176','Ensalada rápida de atún y choclo','Snack',8,1,[('Atún en agua (lata)',100),('Choclo cocido',80),('Tomate',60),('Yogur griego 0% grasa',30),('Limón',10)],
 ['Mezcla el atún escurrido con el choclo y el tomate picado.','Aliña con yogur y limón. '+S])
r('r177','Batido de piña y skyr','Snack',5,1,[('Skyr / yogur alto en proteína',200),('Leche descremada (Colun/Soprole)',200),('Piña',100),('Proteína whey en polvo',15)],
 ['Licúa todo 1 minuto.','Sirve frío.'])
r('r178','Tostada de cottage con pera','Snack',5,1,[('Pan de centeno',60),('Queso cottage',230),('Pera',100)],
 ['Tuesta el pan.','Unta el cottage y cubre con la pera en láminas.'])
r('r179','Muffins de huevo con jamón y espinaca','Snack',25,1,[('Huevo entero',150),('Clara de huevo',66),('Jamón de pavo',40),('Espinaca cruda',30),('Queso mozzarella',15)],
 ['Bate huevos y claras; agrega el jamón picado, la espinaca y el queso. '+S,'Reparte en moldes de muffin.','Hornea 15 minutos a 180 °C.'])
r('r180','Pudín de chía y skyr','Snack',5,1,[('Semillas de chía',25),('Leche descremada (Colun/Soprole)',150),('Skyr / yogur alto en proteína',200),('Frutillas',80),('Miel',5)],
 ['Mezcla chía, leche y skyr.','Refrigera al menos 3 horas.','Sirve con las frutillas y la miel. Tiempo de reposo aparte.'])
# Almuerzos r181-r190
r('r181','Pollo con porotos blancos y espinaca','Almuerzo',30,1,[('Pechuga de pollo cruda',120),('Porotos blancos cocidos',150),('Espinaca cocida',100),('Cebolla',50),('Aceite vegetal',8)],
 ['Sofríe la cebolla en el aceite.','Agrega el pollo en cubos y cocina 6 minutos.','Suma los porotos y la espinaca 5 minutos. '+S])
r('r182','Merluza al horno con arroz y verduras','Almuerzo',30,1,[('Merluza cocida',180),('Arroz blanco cocido',180),('Zanahoria',60),('Zapallo italiano',100),('Aceite vegetal',8)],
 ['Hornea la merluza con limón 15 minutos a 180 °C.','Saltea zanahoria y zapallo italiano en el aceite.','Sirve con el arroz. '+S])
r('r183','Guiso de porotos con pavo','Almuerzo',35,1,[('Porotos blancos cocidos',180),('Pavo molido cocido',100),('Zapallo camote cocido',100),('Cebolla',60),('Aceite vegetal',8)],
 ['Sofríe la cebolla y el pavo en el aceite.','Agrega los porotos y el zapallo con un chorro de agua.','Cocina 10 minutos. '+S])
r('r184','Tallarines con salsa de carne y verduras','Almuerzo',30,1,[('Fideos crudos',90),('Carne molida de vacuno cruda',130),('Salsa de tomate (envasada)',100),('Zanahoria',50),('Queso parmesano',15)],
 ['Cuece los fideos.','Dora la carne con la zanahoria rallada y agrega la salsa.','Mezcla con los fideos y termina con parmesano. '+S])
r('r185','Pechuga a la plancha con papas y ensalada de repollo','Almuerzo',25,1,[('Pechuga de pollo cruda',180),('Papa cocida',250),('Ensalada de repollo',100)],
 ['Cocina la pechuga a la plancha 6 minutos por lado. '+S,'Sirve con las papas cocidas y la ensalada de repollo.'])
r('r186','Arroz graneado con lomo y huevo','Almuerzo',25,1,[('Arroz graneado (con aceite)',180),('Lomo liso cocido',100),('Huevo entero',50),('Ensalada chilena (con aceite)',100)],
 ['Calienta el lomo en láminas.','Fríe el huevo.','Sirve con el arroz y la ensalada chilena.'])
r('r187','Lentejas con carne molida','Almuerzo',30,1,[('Lentejas cocidas',250),('Carne molida de vacuno cocida',90),('Zanahoria',60),('Cebolla',50),('Aceite vegetal',5)],
 ['Sofríe cebolla y zanahoria rallada en el aceite.','Agrega la carne y las lentejas con un chorro de agua.','Cocina 8 minutos. '+S])
r('r188','Cazuela de pavo y verduras','Almuerzo',45,2,[('Pechuga de pavo cocida',250),('Papa cocida',300),('Zapallo camote cocido',200),('Choclo cocido',160),('Arroz blanco cocido',100),('Caldo de pollo',600)],
 ['Calienta el caldo con papas y zapallo en trozos 12 minutos.','Agrega choclo, arroz y el pavo en trozos 6 minutos.','Sirve caliente con cilantro. '+S])
r('r189','Salmón con fideos y brócoli','Almuerzo',25,1,[('Salmón crudo',150),('Fideos crudos',80),('Brócoli cocido',120),('Aceite de oliva',5)],
 ['Cuece los fideos.','Cocina el salmón a la plancha 4 minutos por lado.','Sirve con el brócoli y un hilo de aceite. '+S])
r('r190','Ensalada de porotos negros, pollo y choclo','Almuerzo',15,1,[('Porotos negros cocidos',150),('Pechuga de pollo cocida sin piel',90),('Choclo cocido',80),('Tomate',100),('Aceite de oliva',10)],
 ['Mezcla porotos, pollo desmenuzado, choclo y tomate.','Aliña con el aceite y limón. '+S])
# Cenas r191-r200
r('r191','Reineta con puré de camote y espárragos','Cena',30,1,[('Reineta cocida',170),('Camote cocido',200),('Espárragos',100),('Aceite de oliva',5)],
 ['Hornea la reineta con limón 12 minutos a 190 °C.','Aplasta el camote para el puré.','Saltea los espárragos en el aceite 3 minutos. '+S])
r('r192','Pollo salteado con champiñones y quinoa','Cena',25,1,[('Pechuga de pollo cruda',150),('Quinoa cocida',150),('Champiñones',100),('Cebolla',40),('Aceite vegetal',8)],
 ['Dora el pollo en cubos en el aceite.','Agrega cebolla y champiñones 5 minutos. '+S,'Sirve sobre la quinoa.'])
r('r193','Tortilla de zapallo italiano y quesillo','Cena',20,1,[('Huevo entero',150),('Clara de huevo',66),('Zapallo italiano',150),('Quesillo',60),('Aceite vegetal',5)],
 ['Saltea el zapallo italiano rallado en el aceite.','Agrega los huevos batidos con las claras y el quesillo.','Cocina tapado a fuego bajo 6 minutos. '+S])
r('r194','Fideos con camarones y tomate','Cena',20,1,[('Fideos crudos',80),('Camarones cocidos',150),('Tomate',100),('Ajo',3),('Aceite de oliva',8)],
 ['Cuece los fideos.','Dora el ajo en el aceite; agrega el tomate picado y los camarones 3 minutos.','Mezcla con los fideos. '+S])
r('r195','Zapallos italianos rellenos de pavo','Cena',40,2,[('Zapallo italiano',500),('Pavo molido cocido',250),('Salsa de tomate (envasada)',100),('Queso mozzarella',60),('Cebolla',60)],
 ['Parte los zapallos y vacía un poco el centro.','Sofríe cebolla y pavo con la salsa de tomate; rellena.','Cubre con queso y hornea 20 minutos a 200 °C. '+S])
r('r196','Wok de tofu y huevo con arroz','Cena',20,1,[('Tofu',200),('Huevo entero',100),('Brócoli crudo',100),('Zanahoria',50),('Salsa de soya',10),('Aceite vegetal',8),('Arroz blanco cocido',120)],
 ['Dora el tofu en cubos en el aceite.','Agrega las verduras y la soya 5 minutos.','Suma el huevo batido y revuelve; sirve con el arroz.'])
r('r197','Sardinas con papas y ensalada','Cena',15,1,[('Sardinas en lata',120),('Papa cocida',250),('Tomate',100),('Cebolla',20),('Aceite de oliva',8)],
 ['Escurre las sardinas.','Sirve con las papas cocidas y la ensalada de tomate y cebolla aliñada con el aceite. '+S])
r('r198','Machas al limón con quinoa','Cena',20,1,[('Machas',250),('Quinoa cocida',120),('Tomate',80),('Limón',15),('Aceite de oliva',8)],
 ['Calienta las machas con limón 3 minutos.','Mezcla la quinoa con el tomate picado y el aceite.','Sirve junto. '+S])
r('r199','Lomo de cerdo con ensalada de lentejas','Cena',20,1,[('Lomo de cerdo cocido',120),('Lentejas cocidas',150),('Tomate',80),('Rúcula',20),('Aceite de oliva',8)],
 ['Calienta el lomo en láminas.','Mezcla las lentejas con tomate, rúcula y aceite. '+S,'Sirve junto.'])
r('r200','Pollo y verduras al horno','Cena',45,2,[('Pechuga de pollo cruda',340),('Papa cocida',300),('Zanahoria',100),('Zapallo italiano',150),('Cebolla',80),('Aceite de oliva',15)],
 ['Pon todo en una bandeja con el aceite. '+S,'Hornea 35 minutos a 200 °C moviendo una vez.','Reparte en 2 porciones.'])

if __name__=='__main__':
    foods={x[0]:x for x in json.load(open('/home/claude/volt/foods.json',encoding='utf8'))}
    prev=T1.R+T2.R+T3.R+T4.R
    names=[x[1] for x in prev+R];ids=[x[0] for x in prev+R]
    assert len(set(names))==200 and len(set(ids))==200
    ok=0
    for id_,name,cat,mn,serv,ing,steps in R:
        t=[0,0]
        for n,g in ing:
            assert n in foods,(id_,n);f=foods[n]
            q=g/serv;q=round(q) if q<=20 else int(q/5+0.5)*5
            t[0]+=q*f[1]/100;t[1]+=q*f[2]/100
        print(id_,name,'|',cat,serv,round(t[0]),round(t[1],1))
        if 30<=t[1]<=50:ok+=1
    print('con 30-50 g:',ok,'de',len(R))
    if len(sys.argv)>1:
        json.dump([[a,b,c,d,e,[list(i) for i in f],g] for a,b,c,d,e,f,g in prev+R],open(sys.argv[1],'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
