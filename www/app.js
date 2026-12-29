"use strict";
/* =========================================================
   Biblioteka · logika aplikacji
   ========================================================= */

/* ---------- Tłumaczenia ---------- */
const TX={
 myBooks:["Moje książki","My books","Мои книги"],toBuy:["Do kupienia","To buy","Купить"],
 searchPh:["Szukaj tytułu, autora, tematu…","Search title, author, subject…","Поиск по названию, автору, теме…"],
 s_author:["Autor","Author","Автор"],s_title:["Tytuł","Title","Название"],s_year:["Rok","Year","Год"],s_added:["Nowe","Newest","Новые"],
 fillNow:["Uzupełnij","Fill in","Заполнить"],queue:["Czeka na opis z internetu:","Waiting for description:","Ждут описания:"],
 quotesH:["Cytaty","Quotes","Цитаты"],qSearchPh:["Szukaj w cytatach i notatkach…","Search quotes and notes…","Поиск по цитатам…"],
 boblioSub:["twój bibliotekarz","your librarian","ваш библиотекарь"],askPh:["Zapytaj Boblia…","Ask Boblio…","Спросите Боблио…"],
 moreH:["Więcej","More","Ещё"],g_boblio:["Boblio","Boblio","Боблио"],g_lang:["Język aplikacji","App language","Язык приложения"],g_copy:["Kopia katalogu","Catalogue backup","Копия каталога"],g_app:["Aplikacja","App","Приложение"],
 keyH:["Klucz API dla Boblia","API key for Boblio","API-ключ для Боблио"],keyOn:["Klucz zapisany, Boblio działa","Key saved, Boblio is active","Ключ сохранён, Боблио работает"],keyOff:["Brak klucza, Boblio śpi","No key, Boblio is asleep","Нет ключа, Боблио спит"],
 keyInfo:["Klucz zakładasz na platform.claude.com (API keys). Zostaje tylko w tym telefonie. Bez klucza działa skanowanie i opisy z katalogów, a odczyt zdjęć i rozmowa z Bobliem nie.","Create the key at platform.claude.com (API keys). It stays on this phone only.","Ключ создаётся на platform.claude.com. Он хранится только на этом телефоне."],
 save:["Zapisz","Save","Сохранить"],saved:["Zapisano","Saved","Сохранено"],
 export:["Zapisz kopię (np. do OneDrive)","Save a copy (e.g. OneDrive)","Сохранить копию"],exportSub:["Książki, cytaty i przepisane strony. Z tej kopii korzysta Claude przy doktoracie.","Books, quotes and pages.","Книги, цитаты и страницы."],
 import:["Wczytaj kopię","Load a copy","Загрузить копию"],importSub:["Dopisuje książki z pliku, nic nie kasuje","Adds books from file, deletes nothing","Добавляет книги из файла"],
 tour:["Pokaż powitanie","Show the welcome tour","Показать приветствие"],tourSub:["Krótko, jak działa aplikacja","How the app works","Как работает приложение"],
 tabShelf:["Półki","Shelves","Полки"],tabQuotes:["Cytaty","Quotes","Цитаты"],tabMore:["Więcej","More","Ещё"],
 bt_info:["Opis","About","Описание"],bt_quotes:["Cytaty","Quotes","Цитаты"],bt_edit:["Szczegóły","Details","Детали"],
 addQuote:["Dodaj cytat ze zdjęcia strony","Add a quote from a page photo","Цитата с фото страницы"],
 hi_m:["Dzień dobry, Macieju","Good morning, Maciej","Доброе утро, Мачей"],hi_a:["Dzień dobry, Macieju","Good afternoon, Maciej","Добрый день, Мачей"],hi_e:["Dobry wieczór, Macieju","Good evening, Maciej","Добрый вечер, Мачей"],
 nBooks:["książek","books","книг"],nQuotes:["cytatów","quotes","цитат"],nTodo:["do opisania","to describe","без описания"],nPages:["stron","pages","страниц"],
 st_todo:["Do opisania","To describe","Без описания"],st_check:["Do sprawdzenia","To check","Проверить"],st_ok:["Opisana","Described","Описана"],
 emptyLibH:["Twoja półka czeka","Your shelf is waiting","Ваша полка ждёт"],emptyLibP:["Naciśnij pomarańczowy plus na dole i zeskanuj kod kreskowy pierwszej książki.","Tap the orange plus and scan your first book.","Нажмите оранжевый плюс и отсканируйте первую книгу."],
 emptyWishH:["Lista zakupów jest pusta","Your to buy list is empty","Список покупок пуст"],emptyWishP:["W księgarni naciśnij plus, wybierz „Do kupienia” i zeskanuj kod.","In a bookshop tap plus, choose To buy and scan.","В магазине нажмите плюс, выберите «Купить»."],
 emptyFindH:["Nic nie znalazłem","Nothing found","Ничего не найдено"],emptyFindP:["Spróbuj innego słowa albo nazwiska.","Try another word or name.","Попробуйте другое слово."],
 emptyQH:["Tu zbiorą się twoje cytaty","Your quotes will gather here","Здесь будут ваши цитаты"],emptyQP:["Otwórz książkę i naciśnij „Dodaj cytat ze zdjęcia strony”. Zaznaczony ołówkiem fragment trafi tu z gotowym przypisem.","Open a book and tap Add a quote.","Откройте книгу и нажмите «Цитата с фото»."],
 emptyBQH:["Brak cytatów z tej książki","No quotes from this book yet","Цитат пока нет"],emptyBQP:["Zaznacz fragment ołówkiem albo wskaż go palcem, a potem naciśnij pomarańczowy przycisk na dole. Boblio przepisze stronę i zapisze cytat z numerem strony.","Mark a passage and tap the orange button below.","Отметьте фрагмент и нажмите оранжевую кнопку."],
 copyCite:["Kopiuj przypis","Copy footnote","Копировать сноску"],copyQ:["Kopiuj z przypisem","Copy with footnote","Копировать со сноской"],copied:["Skopiowano do schowka","Copied","Скопировано"],
 openBook:["Książka","Book","Книга"],fullPage:["Cała strona","Full page","Вся страница"],del:["Usuń","Delete","Удалить"],
 footnote:["Przypis","Footnote","Сноска"],facts:["Wydanie","Edition","Издание"],subjects:["Tematy i kraje","Subjects and countries","Темы и страны"],where:["Gdzie stoi","Location","Где стоит"],notes:["Notatki","Notes","Заметки"],
 nudgeFillH:["Opis jest niepełny","The description is incomplete","Описание неполное"],nudgeFillP:["Poszukam brakujących danych w katalogach bibliotek.","I'll look up the missing data.","Найду недостающие данные."],nudgeFillB:["Uzupełnij","Fill in","Заполнить"],
 bought:["Kupione, przenieś na półkę","Bought, move to shelf","Куплено, на полку"],wishBadge:["Do kupienia","To buy","Купить"],
 otherEd:["Masz już tę książkę w innym wydaniu","You already own another edition","У вас уже есть другое издание"],
 f_title:["Tytuł","Title","Название"],f_subtitle:["Podtytuł","Subtitle","Подзаголовок"],f_authors:["Autorzy (oddziel średnikiem)","Authors (;)","Авторы (;)"],f_editors:["Redaktorzy","Editors","Редакторы"],f_translators:["Tłumacze","Translators","Переводчики"],
 f_publisher:["Wydawca","Publisher","Издательство"],f_place:["Miejsce wydania","Place","Место"],f_year:["Rok","Year","Год"],f_edition:["Wydanie","Edition","Издание"],f_orig:["Tytuł oryginału","Original title","Название оригинала"],f_reprint:["Przedruk wydania (miejsce, wydawca, rok)","Reprint of (place, publisher, year)","Репринт издания (место, издатель, год)"],reOf:["przedruk wydania","reprint of","репринт издания"],origS:["oryg.","orig.","ориг."],f_volume:["Tom","Volume","Том"],f_series:["Seria","Series","Серия"],f_isbn:["ISBN","ISBN","ISBN"],
 f_pages:["Liczba stron","Pages","Страниц"],f_lang:["Język","Language","Язык"],f_tags:["Tematy (oddziel średnikiem)","Subjects (;)","Темы (;)"],f_countries:["Kraje, kody ISO (np. GE; AM)","Countries (ISO)","Страны (ISO)"],
 f_room:["Pokój","Room","Комната"],f_rack:["Regał","Bookcase","Стеллаж"],f_shelf:["Półka","Shelf","Полка"],f_notes:["Notatki","Notes","Заметки"],f_status:["Stan opisu","Status","Статус"],
 m_fill:["Uzupełnij z internetu","Fill in from the internet","Заполнить из интернета"],m_readPage:["Uzupełnij ze zdjęć strony tytułowej i metryczki","Complete from title and imprint photos","Дополнить по фото титула"],m_cover:["Zmień zdjęcie okładki","Change cover photo","Сменить обложку"],
 m_typeQ:["Wpisz cytat ręcznie","Type a quote","Ввести цитату"],m_toWish:["Przenieś do listy zakupów","Move to to buy list","В список покупок"],m_del:["Usuń z biblioteki","Delete","Удалить"],
 deleted:["Usunięto","Deleted","Удалено"],undo:["Cofnij","Undo","Отменить"],
 addH:["Dodaj książkę","Add a book","Добавить книгу"],addLead:["Wybierz, dokąd trafi i jak ją dodać.","Choose where it goes and how to add it.","Куда и как добавить."],
 modeLib:["Do biblioteki","To library","В библиотеку"],modeWish:["Do kupienia","To buy","Купить"],
 t_scan:["Skanuj kod kreskowy","Scan the barcode","Сканировать штрихкод"],t_scanS:["Najszybciej. Opis i okładkę znajdę sam.","Fastest. I'll find the details and cover.","Быстрее всего."],
 t_photo:["Zdjęcia okładki i strony tytułowej","Photos of cover and title page","Фото обложки и титула"],t_photoS:["Dla książek bez kodu, także rosyjskich i arabskich","For books without a barcode","Для книг без штрихкода"],
 t_manual:["Wpisz ręcznie","Type it in","Ввести вручную"],t_manualS:["Tytuł, autor albo sam numer ISBN","Title, author or ISBN","Название, автор или ISBN"],
 photosH:["Zrób zdjęcia","Take photos","Сделайте фото"],photosLead:["Wystarczy jedno. Z trzech opis będzie pełny.","One is enough, three give a full description.","Достаточно одного."],
 sh_cover:["Okładka","Cover","Обложка"],sh_title:["Strona tytułowa","Title page","Титул"],sh_back:["Metryczka","Imprint","Выходные данные"],
 readAdd:["Odczytaj i dodaj","Read and add","Прочитать и добавить"],gallery:["Z galerii","Gallery","Галерея"],back:["Wstecz","Back","Назад"],
 manualH:["Wpisz książkę","Type a book","Ввести книгу"],add:["Dodaj","Add","Добавить"],isbnOr:["albo tylko ISBN","or just ISBN","или только ISBN"],
 resFound:["Dodano","Added","Добавлено"],scanNext:["Skanuj następną","Scan next","Следующая"],open:["Otwórz","Open","Открыть"],close:["Zamknij","Close","Закрыть"],
 searching:["Szukam w katalogach bibliotek…","Searching library catalogues…","Ищу в каталогах…"],found:["Uzupełniono pól:","Fields filled:","Заполнено полей:"],
 notFound:["Nie znalazłem tego wydania w katalogach. Zrób zdjęcie strony tytułowej i metryczki.","Edition not found. Photograph the title and imprint pages.","Издание не найдено. Сфотографируйте титул."],
 offlineQ:["Brak internetu. Książka czeka i uzupełni się sama po połączeniu.","Offline. Will be filled in when online.","Нет интернета. Заполнится позже."],
 haveItH:["Ta książka już jest na półce","This book is already on your shelf","Эта книга уже на полке"],onWishH:["Ta książka już jest na liście zakupów","Already on your to buy list","Уже в списке покупок"],
 movedLib:["Była na liście zakupów, przeniosłem ją na półkę","Moved from to buy list to the shelf","Перенесено на полку"],
 otherEdH:["Masz już tę książkę","You already have this book","У вас уже есть эта книга"],otherEdP:["To może być inne wydanie. Dodać mimo to?","It may be another edition. Add anyway?","Возможно, другое издание. Добавить?"],
 addAnyway:["Dodaj jako inne wydanie","Add as another edition","Добавить как другое издание"],cancel:["Anuluj","Cancel","Отмена"],showIt:["Pokaż ją","Show it","Показать"],ok:["Dobrze","OK","Хорошо"],
 badIsbn:["To nie jest poprawny numer ISBN","Not a valid ISBN","Неверный ISBN"],module:["Pobieram moduł skanera Google…","Downloading the Google scanner…","Загружаю сканер Google…"],
 noKey:["Najpierw wpisz klucz API w zakładce Więcej","Enter the API key in More first","Сначала введите ключ в «Ещё»"],
 reading:["Boblio odczytuje zdjęcia…","Boblio is reading the photos…","Боблио читает фото…"],readingPage:["Boblio przepisuje stronę…","Boblio is transcribing the page…","Боблио переписывает страницу…"],
 qSaved:["Zapisano cytatów:","Quotes saved:","Сохранено цитат:"],pageSaved:["Strona zapisana, bez zaznaczonego fragmentu","Page saved, no marked passage","Страница сохранена"],
 pageNo:["Numer strony","Page number","Номер страницы"],pageNote:["Notatka, np. rozdział III","Note, e.g. chapter III","Заметка"],
 typeQH:["Wpisz cytat","Type a quote","Ввести цитату"],typeQP:["Przepisz albo wklej fragment.","Type or paste the passage.","Введите фрагмент."],
 hello:["Cześć, jestem Boblio. Znam twoje półki, przepisane strony i cytaty. Pytaj o książki, cytaty i przypisy do doktoratu. Mogę też uzupełniać i poprawiać opisy.","Hi, I'm Boblio. I know your shelves, transcribed pages and quotes. Ask me about books, quotes and footnotes.","Привет, я Боблио. Я знаю ваши полки и цитаты. Спрашивайте о книгах, цитатах и сносках."],
 thinking:["Szukam na półkach…","Searching the shelves…","Ищу на полках…"],listen:["Słucham…","Listening…","Слушаю…"],
 sug1:["Co mam o Abchazji?","What do I have on Abkhazia?","Что у меня об Абхазии?"],sug2:["Cytat o korienizacji","A quote on korenizatsiya","Цитата о коренизации"],sug3:["Uzupełnij wszystkie nieopisane","Fill in all undescribed","Заполнить все"],sug4:["Ile mam książek po rosyjsku?","How many Russian books?","Сколько книг на русском?"],
 exported:["Kopia gotowa, wybierz OneDrive","Copy ready, choose OneDrive","Копия готова"],imported:["Wczytano książek:","Books loaded:","Загружено книг:"],
 o1h:["Twoja biblioteka w kieszeni","Your library in your pocket","Ваша библиотека в кармане"],o1p:["Wszystkie książki z domu, z okładkami i miejscem na półce. Działa też bez internetu.","All your books with covers and shelf places. Works offline.","Все книги с обложками. Работает без интернета."],
 o2h:["Dodajesz jednym gestem","Add with one tap","Добавление одним касанием"],o2p:["Pomarańczowy plus na dole. Skanujesz kod, a opis i okładkę aplikacja znajdzie sama. Ostrzeże też, jeśli książkę już masz.","The orange plus scans the barcode and finds the rest. It warns you about duplicates.","Оранжевый плюс сканирует код и находит описание."],
 o3h:["Boblio i cytaty do doktoratu","Boblio and dissertation quotes","Боблио и цитаты"],o3p:["Zaznacz fragment ołówkiem i zrób zdjęcie strony. Boblio przepisze ją, zapisze cytat z przypisem i znajdzie go, gdy zapytasz.","Mark a passage and photograph the page. Boblio saves the quote with a footnote.","Отметьте фрагмент и сфотографируйте страницу."],
 mapNoCountry:["Bez przypisanego kraju","Without a country","Без страны"],mapNoCountryP:["Boblio przypisze kraje po tytułach i tematach.","Boblio will assign countries from titles and subjects.","Боблио определит страны."],mapFillB:["Przypisz","Assign","Назначить"],
 mapFilled:["Przypisano kraje książkom:","Countries assigned to books:","Страны назначены книгам:"],mapEmptyH:["Mapa jest jeszcze pusta","The map is still empty","Карта пока пуста"],mapEmptyP:["Kraje pojawią się, gdy książki będą miały je w opisie.","Countries appear once books have them.","Страны появятся из описаний."],
 addNext:["Dodaj następną:","Add the next one:","Добавить следующую:"],nx_scan:["Skan kodu","Scan code","Штрихкод"],nx_photo:["Zdjęcia","Photos","Фото"],nx_manual:["Ręcznie","Type in","Вручную"],done:["Gotowe","Done","Готово"],
 addPhotosThis:["Uzupełnij ze zdjęć strony tytułowej i metryczki","Complete from title and imprint page photos","Дополнить по фото титула"],photosFor:["Dopiszę dane wydrukowane w książce:","I'll add the printed details to:","Добавлю данные в книгу:"],readFill:["Odczytaj i uzupełnij","Read and complete","Прочитать и дополнить"],
 nfH:["Nie znalazłem tej książki","Book not found","Книга не найдена"],nfP:["Nic nie zapisałem. Co zrobić?","Nothing was saved. What next?","Ничего не сохранено. Что делать?"],nfPhoto:["Zrób zdjęcia","Take photos","Сфотографировать"],nfMan:["Wpisz ręcznie","Type it in","Ввести вручную"],nfNum:["Zapisz sam numer","Save the number only","Сохранить только номер"],nfNo:["Nie zapisuj","Don't save","Не сохранять"],nfSaved:["Zapisano sam numer ISBN","ISBN saved","ISBN сохранён"],rUndo:["To nie ta książka, usuń","Wrong book, remove","Не та книга, удалить"],
 mvOut:["Przenieś na nowy telefon","Move to a new phone","Перенести на новый телефон"],mvOutS:["Wszystko: książki, okładki, zdjęcia stron, oceny i ustawienia","Everything: books, covers, pages and settings","Всё: книги, обложки, страницы и настройки"],
 mvIn:["Przenieś z innego telefonu","Move from another phone","Перенести с другого телефона"],mvInS:["Zeskanuj kod ze starego telefonu","Scan the code from the old phone","Отсканируйте код со старого телефона"],
 mvHave:["Mam już bibliotekę na innym telefonie","I have a library on another phone","У меня уже есть библиотека"],
 mv1H:["Zainstaluj aplikację na nowym telefonie","Install the app on the new phone","Установите приложение на новый телефон"],mv1P:["Zeskanuj ten kod zwykłym aparatem nowego telefonu, pobierz plik i zainstaluj. Jeśli aplikacja już tam jest, naciśnij Dalej.","Scan this code with the new phone's camera, download and install.","Отсканируйте код камерой нового телефона, скачайте и установите."],
 mv2H:["Zeskanuj kod w nowym telefonie","Scan the code on the new phone","Отсканируйте код на новом телефоне"],mv2P:["W nowym telefonie otwórz Bibliotekę i naciśnij „Mam już bibliotekę na innym telefonie”. Nikomu nie pokazuj tego kodu, zawiera twoje klucze.","Open the app there and tap “I have a library on another phone”. Keep this code private, it holds your keys.","Откройте приложение и нажмите «У меня уже есть библиотека». Никому не показывайте код, в нём ваши ключи."],
 mvSave:["Zapisuję wszystko","Saving everything","Сохраняю всё"],mvSaveP:["Nie zamykaj aplikacji. Pierwszy raz może to potrwać kilka minut.","Keep the app open. The first time may take a few minutes.","Не закрывайте приложение."],
 mvGet:["Przenoszę bibliotekę","Moving your library","Переношу библиотеку"],mvDone:["Wszystko przeniesione","Everything moved","Всё перенесено"],
 mvCnt:["Książki: {b}. Okładki: {c}. Strony: {p}. Zdjęcia stron: {i}.","Books: {b}. Covers: {c}. Pages: {p}. Page photos: {i}.","Книги: {b}. Обложки: {c}. Страницы: {p}. Фото страниц: {i}."],
 mvSame:["Liczby zgadzają się ze starym telefonem.","The numbers match the old phone.","Числа совпадают со старым телефоном."],
 mvMiss:["Nie wszystko się jeszcze przeniosło","Not everything has moved yet","Перенесено не всё"],mvMissP:["Na starym telefonie było: ","The old phone had: ","На старом телефоне было: "],mvKeep:["Nie kasuj niczego na starym telefonie. Sprawdź internet i spróbuj ponownie.","Delete nothing on the old phone. Check the connection and retry.","Ничего не удаляйте на старом телефоне. Повторите попытку."],
 mvFail:["Nie udało się zapisać wszystkiego","Could not save everything","Не удалось сохранить всё"],mvRetry:["Spróbuj ponownie","Try again","Повторить"],mvClose:["Zamknij","Close","Закрыть"],
 mvNoCfg:["Najpierw włącz automatyczną kopię na GitHub w ustawieniach, bo przez nią przechodzą książki i zdjęcia.","First turn on the automatic copy to GitHub in settings.","Сначала включите автокопию на GitHub."],mvBad:["To nie jest kod przenoszenia Biblioteki. Na starym telefonie wejdź w Więcej, „Przenieś na nowy telefon”.","This is not a Library transfer code.","Это не код переноса Библиотеки."],
 phCnt:["okładki i zdjęcia","covers and photos","обложки и фото"],phErr:["Okładki i zdjęcia czekają na zapis","Covers and photos are waiting","Обложки и фото ждут сохранения"],
 drWait:["Szukam książki…","Looking for the book…","Ищу книгу…"],drQ:["Czy to ta książka?","Is this the book?","Это та книга?"],drLead:["Jeszcze nic nie zapisałem.","Nothing is saved yet.","Пока ничего не сохранено."],drAdd:["Dodaj do biblioteki","Add to library","Добавить в библиотеку"],drAddW:["Dodaj do listy zakupów","Add to the shopping list","Добавить в список покупок"],drNext:["Dodaj i przejdź do następnej","Add and go to the next","Добавить и перейти к следующей"],drWrong:["To nie ta, zrób zdjęcia","Wrong one, take photos","Не та, сфотографировать"],drDone:["Dodano","Added","Добавлено"],notAdded:["Nie dodano","Not added","Не добавлено"],mvLibQ:["Przenieść ją z listy zakupów do biblioteki?","Move it from the shopping list to the library?","Перенести её в библиотеку?"],mvLibY:["Przenieś do biblioteki","Move to library","Перенести"],
 owH:["Ta książka jest na liście zakupów","This book is on your shopping list","Эта книга есть в списке покупок"],owP:["Masz ją już na półce, więc nie trzeba jej kupować. Zdjąć ją z listy?","You already own it. Remove it from the list?","Она уже есть у вас. Убрать из списка?"],owDel:["Zdejmij z listy","Remove from list","Убрать из списка"],owKeep:["Zostaw na liście","Keep on the list","Оставить"],owDone:["Zdjęto z listy zakupów","Removed from the shopping list","Убрано из списка"],owBar:["Masz już na półce","Already on your shelf","Уже на полке"],owBarP:["Tych książek nie trzeba kupować.","No need to buy these.","Эти книги покупать не нужно."],owAllH:["Zdjąć te książki z listy zakupów?","Remove these from the shopping list?","Убрать эти книги из списка?"],owTag:["Masz już na półce","Already owned","Уже есть"],owHave:["Masz już tę książkę na półce","You already own this book","Эта книга уже на полке"],owWarn:["Nie trzeba jej kupować, chyba że chcesz mieć inne wydanie albo wersję w innym języku.","No need to buy it, unless you want another edition or language.","Покупать не нужно, если не хотите другое издание."],owNo:["Nie dodawaj","Don't add","Не добавлять"],
 cvEdit:["Przytnij i popraw okładkę","Crop and fix the cover","Обрезать и исправить обложку"],cvH:["Zaznacz rogi okładki","Mark the cover corners","Отметьте углы обложки"],cvAuto:["Znajdź sam","Auto","Авто"],cvAll:["Całe zdjęcie","Whole photo","Всё фото"],cvRot:["Obróć","Rotate","Повернуть"],cvLight:["Popraw światło","Fix the light","Исправить свет"],cvCut:["Okładka wycięta z tła","Cover cut out","Обложка вырезана"],cvFix:["Popraw","Adjust","Исправить"],
 readAs:["Ze zdjęć odczytałem","Read from your photos","С фотографий прочитано"],readCmp:["Niżej książka, która już stoi na półce.","Below is the book already on your shelf.","Ниже книга, которая уже на полке."],otherVol:["To inny tom tej książki","It's another volume","Это другой том"],otherVolAdd:["To inny tom, dodaj","Another volume, add it","Другой том, добавить"],whichVol:["Który to tom?","Which volume is it?","Какой это том?"],whichVolP:["Wpisz numer tomu książki, którą dodajesz.","Enter the volume number of the book you're adding.","Номер тома добавляемой книги."],whichVolOld:["Tom, który już stoi na półce","Volume already on the shelf","Том, который уже на полке"],
 fk_tag:["Temat","Subject","Тема"],fk_phd_rel:["Doktorat, przydatność"],fk_phd_ch:["Doktorat, rozdział"],fk_phd_h:["Doktorat, hipoteza"],fk_phd_reg:["Doktorat, ustrój"],fk_phd_case:["Doktorat, przypadek"],
 phdH:["Doktorat","Dissertation","Диссертация"],phdEmpty:["Ta książka nie ma jeszcze oceny przydatności dla doktoratu."],phdRate:["Oceń dla doktoratu"],phdAgain:["Oceń ponownie"],phdEdit:["Popraw"],phdByC:["Ocena Claude’a"],phdGuess:["Ocena Claude’a, przypuszczenie na podstawie opisu. Sfotografuj spis treści i oceń ponownie, żeby była pewniejsza."],phdByYou:["Ocena poprawiona przez ciebie"],phdDone:["Ocena dla doktoratu zapisana"],phdRun:["Oceniam książki bez oceny"],phdNone:["Wszystkie książki mają już ocenę"],notIsbnH:["To nie jest kod ISBN"],notIsbnP:["Skaner odczytał {c}. To kod sklepu albo ceny, nie numer książki. Kod ISBN zaczyna się od 978 albo 979 i zwykle stoi nad nim napis ISBN albo EAN. Zasłoń palcem naklejki i mały kod z ceną obok, a potem zeskanuj jeszcze raz."],scanAgain:["Skanuj jeszcze raz"],typeIsbn:["Wpisz numer"],bobNews:["Mam odpowiedź"],bobThink:["Myślę…"],bobShelf:["Przeglądam półki…"],bobPages:["Czytam przepisane strony…"],bobCat:["Szukam w katalogach…"],bobPhd:["Oceniam dla doktoratu…"],bobPhoto:["Czytam zdjęcia…"],bobPage:["Przepisuję stronę…"],bobShow:["Boblio nad aplikacją"],bobImg:["Zdjęcie Boblia"],bobImgS:["Wybierz kwadratowe zdjęcie z twarzą na środku. Zostaje tylko w tym telefonie."],bobImgDel:["Przywróć rysunek"],bobShowS:["Ikonka, którą można przesuwać. Pokazuje, kiedy szukam albo myślę."],phdBusy:["Oceniam przydatność dla doktoratu…"],phdFail:["Ocena się nie udała."],phdRel:["Przydatność"],phdCh:["Rozdziały"],phdHyp:["Hipotezy"],phdReg:["Ustroje"],phdCases:["Przypadki"],phdAll:["Oceń książki bez oceny"],phdText:["Teza, hipotezy i plan"],phdTextInfo:["Na tej podstawie Claude ocenia każdą książkę. Po zmianie w doktoracie wklej nową wersję i użyj „Oceń ponownie” albo oceń wszystkie od nowa."],phdReset:["Przywróć wersję domyślną"],phdAllRe:["Oceń wszystkie od nowa"],phdNote:["Co z niej wziąć"],fk_country:["Kraj","Country","Страна"],fk_person:["Osoba","Person","Автор"],fk_publisher:["Wydawca","Publisher","Издательство"],fk_series:["Seria","Series","Серия"],fk_lang:["Język","Language","Язык"],
 twinH:["Ta sama książka stoi na półce drugi raz:","The same book is on the shelf twice:","Та же книга есть ещё раз:"],twinP:["Jeśli to różne tomy, wpisz ich numery.","If they're different volumes, enter their numbers.","Если это разные тома, укажите номера."],twinB:["Tomy","Volumes","Тома"],
 whichVolThis:["Tom tej książki","Volume of this book","Том этой книги"],whichVolOther:["Tom drugiej","Volume of the other","Том второй"],
 g_sync:["Synchronizacja","Sync","Синхронизация"],syncH:["Automatyczna kopia na GitHub","Automatic copy to GitHub","Автокопия на GitHub"],syncInfo:["Po każdej zmianie i przy zamknięciu aplikacja sama zapisuje katalog z cytatami w twoim prywatnym repozytorium. Stamtąd korzysta z niego Claude. Zapisują się tam także okładki, zdjęcia stron i zdjęcie Boblia.","After every change the catalogue is saved to your private repository, where Claude reads it.","После каждого изменения каталог сохраняется в вашем приватном репозитории."],
 syncNow:["Synchronizuj teraz","Sync now","Синхронизировать"],syncOff:["Wyłączona, wpisz repozytorium i token","Off, enter repository and token","Выключена"],syncLast:["Ostatnio:","Last:","Последняя:"],syncBusy:["Synchronizuję…","Syncing…","Синхронизация…"],syncOk:["Zsynchronizowano","Synced","Синхронизировано"],
 syncNoCfg:["Najpierw wpisz repozytorium i token","Enter repository and token first","Сначала укажите репозиторий и токен"],syncAuth:["Token nie działa albo nie ma prawa zapisu do repozytorium","Token invalid or lacks write access","Токен не работает"],syncNoRepo:["Nie znalazłem repozytorium. Sprawdź nazwę i czy token ma do niego dostęp.","Repository not found","Репозиторий не найден"],
 next:["Dalej","Next","Далее"],start:["Zaczynamy","Let's start","Начнём"],skip:["Pomiń","Skip","Пропустить"]
};
let LG=localStorage.getItem("lib_lang")||"pl";
const t=k=>{const a=TX[k];return a?(a[{pl:0,en:1,ru:2}[LG]]||a[0]):k};
function applyLang(){
 document.documentElement.lang=LG;
 document.querySelectorAll("[data-t]").forEach(el=>el.textContent=t(el.dataset.t));
 document.querySelectorAll("[data-p]").forEach(el=>el.placeholder=t(el.dataset.p));
 document.querySelectorAll("#langSeg button").forEach(b=>b.classList.toggle("on",b.dataset.l===LG));
 refreshAll();
}

/* ---------- Narzędzia ---------- */
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const list=v=>Array.isArray(v)?v.filter(Boolean).map(String):String(v||"").split(";").map(s=>s.trim()).filter(Boolean);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const P=(window.Capacitor&&window.Capacitor.Plugins)||{};
const isNative=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
const LANGS={pl:"polski",en:"angielski",ru:"rosyjski",ar:"arabski",fa:"perski",de:"niemiecki",fr:"francuski",uk:"ukraiński",ka:"gruziński",hy:"ormiański",tr:"turecki",inne:"inny"};
const L3={pol:"pl",eng:"en",rus:"ru",ara:"ar",per:"fa",fas:"fa",ger:"de",deu:"de",fre:"fr",fra:"fr",ukr:"uk",geo:"ka",kat:"ka",arm:"hy",hye:"hy",tur:"tr"};
const ico=(n,cls="")=>`<svg class="${cls}"><use href="#i-${n}"/></svg>`;
function cleanIsbn(s){return String(s||"").toUpperCase().replace(/[^0-9X]/g,"")}
function validIsbn(s){s=cleanIsbn(s);if(s.length===13&&/^\d+$/.test(s)){let x=0;for(let i=0;i<12;i++)x+=(+s[i])*(i%2?3:1);return (10-x%10)%10===+s[12]}
 if(s.length===10){let x=0;for(let i=0;i<10;i++)x+=(s[i]==="X"?10:+s[i])*(10-i);return x%11===0}return false}
function to13(s){s=cleanIsbn(s);if(s.length!==10)return s;const b="978"+s.slice(0,9);let x=0;for(let i=0;i<12;i++)x+=(+b[i])*(i%2?3:1);return b+((10-x%10)%10)}
async function http(url,{method="GET",headers={},data=null,type="json"}={}){
 if(P.CapacitorHttp){
  const r=await P.CapacitorHttp.request({url,method,headers,data:data||undefined,responseType:type==="blob"?"blob":type==="text"?"text":"json",connectTimeout:15000,readTimeout:90000});
  if(r.status>=400){const e=new Error("HTTP "+r.status);e.status=r.status;e.body=r.data;throw e}
  return r.data}
 const r=await fetch(url,{method,headers,body:data?JSON.stringify(data):undefined});
 if(!r.ok){const e=new Error("HTTP "+r.status);e.status=r.status;try{e.body=await r.json()}catch(x){}throw e}
 if(type==="blob"){const b=await r.blob();return await new Promise(res=>{const f=new FileReader();f.onload=()=>res(String(f.result).split(",")[1]);f.readAsDataURL(b)})}
 return type==="text"?r.text():r.json();
}
function shrink(src,max=520){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height));const c=document.createElement("canvas");c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext("2d").drawImage(i,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.82))};i.onerror=rej;i.src=src})}
async function fileToData(f,max){const u=URL.createObjectURL(f);try{return await shrink(u,max)}finally{URL.revokeObjectURL(u)}}
function hap(kind="light"){try{if(P.Haptics){if(kind==="warn")P.Haptics.notification({type:"WARNING"});else if(kind==="ok")P.Haptics.notification({type:"SUCCESS"});else P.Haptics.impact({style:kind==="heavy"?"HEAVY":"LIGHT"})}else if(navigator.vibrate)navigator.vibrate(kind==="warn"?[160,80,160]:kind==="ok"?60:20)}catch(e){}}
async function copyTxt(s){try{await navigator.clipboard.writeText(s)}catch(e){const ta=document.createElement("textarea");ta.value=s;document.body.append(ta);ta.select();document.execCommand("copy");ta.remove()}toast(t("copied"));hap()}
const errMsg=e=>String(e?.body?.error?.message||e?.message||e);

/* ---------- Baza w telefonie (IndexedDB) ---------- */
let idb;const books=new Map(),pages=new Map();
function openDB(){return new Promise((res,rej)=>{const r=indexedDB.open("biblioteka",2);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains("books"))d.createObjectStore("books",{keyPath:"id"});if(!d.objectStoreNames.contains("pages"))d.createObjectStore("pages",{keyPath:"id"})};r.onsuccess=()=>{idb=r.result;res()};r.onerror=()=>rej(r.error)})}
const getAll=st=>new Promise((res,rej)=>{const q=idb.transaction(st).objectStore(st).getAll();q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});
function put(st,x){return new Promise((res,rej)=>{const tx=idb.transaction(st,"readwrite");tx.objectStore(st).put(x);tx.oncomplete=()=>res(x);tx.onerror=()=>rej(tx.error)})}
function del(st,id){return new Promise(res=>{const tx=idb.transaction(st,"readwrite");tx.objectStore(st).delete(id);tx.oncomplete=()=>res()})}
let rq=null;function refreshSoon(){if(rq)return;rq=requestAnimationFrame(()=>{rq=null;refreshAll()})}
/* Szkic: książka znaleziona, ale jeszcze nie zatwierdzona. Nie ma jej w katalogu, w bazie ani w synchronizacji, dopóki Maciej nie naciśnie Dodaj. */
const drafts=new Map(),getB=id=>books.get(id)||drafts.get(id);
async function dbPut(b,keep){if(b.draft)return b;if(!keep)b.updated=new Date().toISOString();books.set(b.id,b);unDel(b.id);await put("books",b);refreshSoon();if(!keep)syncSoon();return b}
async function dbDel(id,keep){books.delete(id);await del("books",id);if(!keep)markDel(id);refreshSoon();if(!keep)syncSoon()}
async function pgPut(x,keep){if(!keep)x.updated=new Date().toISOString();pages.set(x.id,x);unDel(x.id);await put("pages",x);refreshSoon();if(!keep)syncSoon();return x}
async function pgDel(id,keep){pages.delete(id);await del("pages",id);if(!keep)markDel(id);refreshSoon();if(!keep)syncSoon()}
const delMap=()=>{try{return JSON.parse(localStorage.getItem("lib_del")||"{}")}catch(e){return{}}};
function markDel(id){const m=delMap();m[id]=new Date().toISOString();localStorage.setItem("lib_del",JSON.stringify(m))}
function unDel(id){const m=delMap();if(m[id]){delete m[id];localStorage.setItem("lib_del",JSON.stringify(m))}}
const pagesOf=id=>[...pages.values()].filter(x=>x.bookId===id).sort((a,b)=>(parseInt(a.page)||0)-(parseInt(b.page)||0));
const quotesOf=id=>pagesOf(id).reduce((n,x)=>n+list(x.quotes).length,0);
const isDone=b=>!!(b.title&&b.publisher&&b.year&&(list(b.authors).length||list(b.editors).length));
const normT=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^\p{L}\p{N} ]/gu," ").replace(/\s+/g," ").trim();
const surn=b=>list(b.authors).concat(list(b.editors)).map(a=>normT(a).split(" ").pop()).filter(Boolean);
const VOLW={one:1,first:1,two:2,second:2,three:3,third:3,four:4,fourth:4,five:5,fifth:5,six:6,seven:7,eight:8,nine:9,ten:10,pierwszy:1,drugi:2,trzeci:3,czwarty:4,"piąty":5,"первый":1,"второй":2,"третий":3,"четвертый":4,"четвёртый":4};
function roman(r){const V={i:1,v:5,x:10,l:50};let n=0;for(let i=0;i<r.length;i++){const a=V[r[i]],b=V[r[i+1]]||0;n+=a<b?-a:a}return n}
function normVol(v){v=String(v||"").trim().toLowerCase();if(!v)return"";const m=v.match(/\d+/);if(m)return String(+m[0]);if(VOLW[v])return String(VOLW[v]);if(/^[ivxl]+$/.test(v))return String(roman(v));return v}
function volOf(b){if(b.volume)return normVol(b.volume);const s=[b.title,b.subtitle].join(" ").toLowerCase();
 const m=s.match(/(?:\bvol(?:ume)?\.?|\btome?\b|\bt\.|\bband\b|\bbd\.|\bpart\b|\bcz(?:ęść|\.)|том|\bт\.|часть|\bч\.|книга)\s*([0-9]+|[ivxl]+\b|[a-ząęóśłżźćńёа-я]+)/i);const r=m?normVol(m[1]):"";return /^\d+$/.test(r)?r:""}
const diffVol=(a,b)=>{const x=volOf(a),y=volOf(b);return !!(x&&y&&x!==y)};
/* Numer w serii wydawniczej („Biblioteka Podróżnicza 19”) to nie tom dzieła: różne numery w tej samej serii to różne książki */
function serOf(b){const s=normT(b.series);const m=s.match(/^(.*?)\s+(?:(?:tom|t|nr|no|vol|volume|том|т|вып|cz)\s+)?(\d+|[ivxl]+)$/);return m&&m[1]?{n:m[1].trim(),v:normVol(m[2])}:null}
const diffSer=(a,b)=>{const x=serOf(a),y=serOf(b);return !!(x&&y&&x.n===y.n&&x.v!==y.v)};
const otherBook=(a,b)=>{if(!a.title||!b.title)return false;const x=normT(a.title),y=normT(b.title);if(x===y||x.startsWith(y)||y.startsWith(x))return false;const p=surn(a),q=surn(b);return !!(p.length&&q.length&&!p.some(z=>q.includes(z)))};
function twins(b){if(volOf(b))return[];return [...books.values()].filter(x=>x.id!==b.id&&!x.wish===!b.wish&&!diffVol(x,b)&&!diffSer(x,b)&&((b.isbn&&x.isbn&&to13(b.isbn)===to13(x.isbn))||(b.title&&x.title&&normT(b.title)===normT(x.title))))}
/* Ta sama książka na półce i na liście zakupów: ten sam ISBN albo tytuł (także oryginału przy przekładach, bez The/A/An) i autor */
const normK=s=>normT(s).replace(/^(the|a|an) (?=.)/,"");
function sameWork(a,b){if(a.id===b.id||diffVol(a,b)||diffSer(a,b))return false;if(a.isbn&&b.isbn&&to13(a.isbn)===to13(b.isbn))return true;
 const T=x=>[x.title,x.title_tr,x.title_orig].map(normK).filter(v=>v.length>=3),A=x=>surn(x).map(fold);const ok=T(a).some(p=>T(b).some(q=>p===q||(Math.min(p.length,q.length)>=8&&(p.startsWith(q+" ")||q.startsWith(p+" ")))));
 if(!ok)return false;const p=A(a),q=A(b);return !p.length||!q.length||p.some(z=>q.includes(z))}
const ownedFor=w=>w.wish?[...books.values()].filter(x=>!x.wish&&sameWork(w,x)):[];
const wishesFor=b=>b.wish?[]:[...books.values()].filter(x=>x.wish&&sameWork(x,b));
async function offWish(b){for(const w of wishesFor(b)){hap("warn");const v=await dialog({icon:"cart",title:t("owH"),text:t("owP"),book:w,buttons:[{label:t("owDel"),value:1},{label:t("owKeep"),value:null,cls:"ghost"}]});if(v){await dbDel(w.id);toast(t("owDone"))}}}
function drawOwned(){let bar=$("#wishOwn");if(!bar){bar=document.createElement("div");bar.id="wishOwn";$("#shelf").before(bar)}
 const L=shelfMode==="wish"?[...books.values()].filter(w=>ownedFor(w).length):[];bar.innerHTML=L.length?`<div class="nudge">${ico("book")}<div><b>${esc(t("owBar"))}: ${L.length}</b>${esc(t("owBarP"))}</div><button class="btn sm" id="owAll">${esc(t("owDel"))}</button></div>`:"";
 const x=$("#owAll");if(x)x.onclick=async()=>{const v=await dialog({icon:"cart",title:t("owAllH"),text:L.map(bTitle).join("; "),buttons:[{label:t("owDel"),value:1},{label:t("cancel"),value:null,cls:"ghost"}]});if(!v)return;for(const w of L)await dbDel(w.id);hap("ok");toast(t("owDone"));renderShelf()}}
function similar(b){const tt=normK(b.title);if(tt.length<3)return[];const su=surn(b);
 return [...books.values()].filter(x=>x.id!==b.id&&x.title&&!diffVol(x,b)&&!diffSer(x,b)&&(!b.isbn||!x.isbn||to13(x.isbn)!==to13(b.isbn))&&(()=>{const xt=normK(x.title);const tm=xt===tt||(Math.min(xt.length,tt.length)>=8&&(xt.startsWith(tt)||tt.startsWith(xt)));if(!tm)return false;const xs=surn(x);return !su.length||!xs.length||su.some(z=>xs.includes(z))})())}
/* Przedruk starszej książki: publisher/place/year opisują egzemplarz w ręku, reprint_of wydanie pierwotne („London, W. Bulmer and Co., 1800”) */
const isRe=e=>/reprint|przedruk|facsimile|faksymile|репринт/i.test(e||"");
const origYear=b=>{const m=String(b.reprint_of||"").match(/1[4-9]\d\d|20\d\d/g);return m?m[m.length-1]:""};
const edTxt=x=>[x.publisher,x.place,x.year,x.reprint_of?`${t("reOf")} ${x.reprint_of}`:"",x.edition&&!(x.reprint_of&&isRe(x.edition))&&((isRe(x.edition)?"":"wyd. ")+x.edition)].filter(Boolean).join(", ");
const bTitle=b=>(b.title||("ISBN "+(b.isbn||"?")))+(b.volume&&!/\b(vol|tom|t\.|том)/i.test(b.title||"")?`, t. ${b.volume}`:"");
const who=b=>list(b.authors).join(", ")||list(b.editors).join(", ");
function cite(b,page){const a=list(b.authors).join(", ")||(list(b.editors).length?list(b.editors).join(", ")+" (red.)":"");const tr=list(b.translators).length?`, przeł. ${list(b.translators).join(", ")}`:"";
 return [a,`${b.title||""}${b.subtitle?". "+b.subtitle:""}${b.volume?", t. "+b.volume:""}${tr}`,[b.publisher,[b.place,b.year].filter(Boolean).join(" ")].filter(Boolean).join(", ")].filter(Boolean).join(", ")+(b.reprint_of?` (przedruk wydania ${b.reprint_of})`:"")+(page?", s. "+page:"")+"."}


/* ---------- Wyszukiwanie ponad alfabetami (cyrylica, polski, angielski) ---------- */
const CYR={"а":"a","б":"b","в":"v","г":"g","ґ":"g","д":"d","е":"e","ё":"e","є":"ie","ж":"zh","з":"z","и":"i","і":"i","ї":"i","й":"i","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"kh","ц":"ts","ч":"ch","ш":"sh","щ":"shch","ъ":"","ы":"y","ь":"","э":"e","ю":"iu","я":"ia"};
function fold(str){return String(str||"").toLowerCase().replace(/[а-яёєіїґ]/g,c=>CYR[c]??c).replace(/ł/g,"l").normalize("NFD").replace(/[̀-ͯ]/g,"")
 .replace(/shch|szcz/g,"sc").replace(/kh|ch/g,"h").replace(/sh|sz/g,"s").replace(/cz|ts|tz/g,"c").replace(/zh|rz/g,"z").replace(/w/g,"v").replace(/ph/g,"f").replace(/[jy]/g,"i").replace(/x/g,"ks").replace(/q/g,"k")
 .replace(/[^\p{L}\p{N}]+/gu," ").replace(/(.)\1+/g,"$1").trim()}
function lev1(a,b){if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,d=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++d>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return d+(a.length-i)+(b.length-j)<=1}
function tokMatch(q,w){if(w.startsWith(q))return true;if(q.length>=4&&lev1(q,w.slice(0,q.length)))return true;if(q.length>=5&&w.startsWith(q.slice(0,q.length-2)))return true;return false}
function matchScore(query,hay){const qs=fold(query).split(" ").filter(Boolean);if(!qs.length)return 1;const ws=fold(hay).split(" ");let n=0;for(const q of qs){if(ws.some(w=>tokMatch(q,w)))n++}return n/qs.length}
const bookHay=b=>[b.title,b.title_tr,b.title_orig,b.subtitle,who(b),list(b.translators).join(" "),b.publisher,list(b.tags).join(" "),b.isbn,b.notes,b.year,b.reprint_of,b.series,b.phd&&b.phd.note].join(" ");

/* ---------- Filtry: temat, kraj, autor, wydawca, seria ---------- */
let fil=null;
const FK={phd_rel:"fk_phd_rel",phd_ch:"fk_phd_ch",phd_h:"fk_phd_h",phd_reg:"fk_phd_reg",phd_case:"fk_phd_case",tag:"fk_tag",country:"fk_country",person:"fk_person",publisher:"fk_publisher",series:"fk_series",lang:"fk_lang"};
function filMatch(f,b){const eq=(a,c)=>fold(a)===fold(c);
 if(f.type==="tag")return list(b.tags).some(x=>eq(x,f.value));
 if(f.type==="country")return list(b.countries).map(x=>x.toUpperCase()).includes(f.value);
 if(f.type==="person")return list(b.authors).concat(list(b.editors),list(b.translators)).some(x=>eq(x,f.value));
 if(f.type==="publisher")return eq(b.publisher,f.value);
 if(f.type==="series")return eq(b.series,f.value);
 if(f.type==="lang")return b.language===f.value;
 if(f.type.startsWith("phd_")){const p=b.phd;if(!p)return false;if(f.type==="phd_rel")return p.rel===f.value;const k={phd_ch:"ch",phd_h:"h",phd_reg:"reg",phd_case:"cases"}[f.type];return list(p[k]).some(x=>k==="ch"||k==="h"?x===f.value:eq(x,f.value))}
 return true}
function filLabel(f){if(f.type==="phd_rel")return PHD_REL[f.value]||f.value;if(f.type==="phd_ch")return f.value+" "+(PHD_CH[f.value]||"").split(".")[0];if(f.type==="phd_h")return f.value+" "+(PHD_H[f.value]||"");if(f.type==="country")return flag(f.value)+" "+cName(f.value);if(f.type==="lang")return LANGS[f.value]||f.value;return f.value}
function drawFilBar(){let bar=$("#filBar");if(!bar){bar=document.createElement("div");bar.id="filBar";$("#shelf").before(bar)}
 if(!fil){bar.innerHTML="";bar.hidden=true;return}bar.hidden=false;
 const n=[...books.values()].filter(b=>(shelfMode==="wish"?b.wish:!b.wish)&&filMatch(fil,b)).length;
 bar.innerHTML=`<div class="filbar">${fil.from?`<button class="ico" id="filBack" aria-label="Wstecz">${ico("back")}</button>`:""}<div><small>${esc(t(FK[fil.type]))}</small><b>${esc(filLabel(fil))}</b></div><span class="cnt">${n}</span><button class="ico" id="filX" aria-label="Wyczyść">${ico("close")}</button></div>`;
 $("#filX").onclick=()=>{popLayer("fil");fil=null;hap();renderShelf()};
 const fb=$("#filBack");if(fb)fb.onclick=()=>back()}
function applyFilter(f){const from=cur;if(layers.some(l=>l.id==="fil"))popLayer("fil");
 if(from&&$("#book").classList.contains("on"))closeBook();
 fil=Object.assign({from},f);$("#q").value="";if(curView!=="v-shelf")showView("v-shelf");window.scrollTo({top:0,behavior:"smooth"});hap();
 pushLayer("fil",()=>{const id=fil&&fil.from;fil=null;renderShelf();if(id&&books.has(id))openBook(id)});
 $("#shelf").classList.remove("stagger");void $("#shelf").offsetWidth;$("#shelf").classList.add("stagger");renderShelf()}
document.addEventListener("click",e=>{const x=e.target.closest("[data-fil]");if(!x)return;e.preventDefault();if(x.closest("#dlg")){$("#dlg").classList.remove("on");popLayer("dlg")}const [type,...v]=x.dataset.fil.split(":");applyFilter({type,value:v.join(":")})});
const fbtn=(type,value,label,cls="tag link")=>`<button class="${cls}" data-fil="${esc(type+":"+value)}">${esc(label??value)}</button>`;

/* ---------- Okładki ---------- */
const PAL=[["#2f6a52","#1d3f2e"],["#e0824f","#a9502a"],["#2a6fb0","#1b4a78"],["#1f8a78","#145a4f"],["#6b4a36","#3b2a22"],["#c9a25b","#8a6a33"]];
function hashC(s){let h=0;for(const c of String(s||""))h=(h*31+c.charCodeAt(0))|0;return PAL[Math.abs(h)%PAL.length]}
function coverHtml(b){const c=hashC(b.title||b.isbn);const ar=b.coverData&&b.coverAR?`;aspect-ratio:${Math.max(.5,Math.min(1.5,b.coverAR))}`:"";return `<div class="cov ${b.coverData?"has":""}" style="--c1:${c[0]};--c2:${c[1]}${ar}">${b.coverData?`<img src="${esc(b.coverData)}" alt="" loading="lazy">`:""}<span>${b.coverData?"":esc(bTitle(b))}</span><i class="st ${esc(b.status||"todo")}"></i></div>`}

/* ---------- Okładka: wycięcie z tła, prostowanie, światło ---------- */
let b3dId="";
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error("obraz"));i.src=src});
function pix(img,w,h){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d",{willReadFrequently:true});x.imageSmoothingQuality="high";x.drawImage(img,0,0,w,h);return x.getImageData(0,0,w,h)}
function findQuad(img){const k=280/Math.max(img.naturalWidth,img.naturalHeight),w=Math.round(img.naturalWidth*k),h=Math.round(img.naturalHeight*k);return Okladka.detectQuad(pix(img,w,h).data,w,h).quad}
async function cutCover(src,o={}){const img=await loadImg(src),W=img.naturalWidth,H=img.naturalHeight,quad=o.quad||findQuad(img);const [w,h]=Okladka.outSize(quad,W,H,640);
 const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d"),out=x.createImageData(w,h);Okladka.warp(pix(img,W,H).data,W,H,quad,w,h,out.data);if(o.light!==false)Okladka.enhance(out.data);x.putImageData(out,0,0);return{data:c.toDataURL("image/jpeg",.86),quad,ar:w/h}}
async function takeCover(b,raw,o={}){b.coverRaw=raw;b.coverSrc="foto";try{const r=await cutCover(raw,o);b.coverData=r.data;b.coverQ=r.quad;b.coverAR=+r.ar.toFixed(4);b.coverLight=o.light!==false}catch(e){b.coverData=await shrink(raw,560);delete b.coverQ;delete b.coverAR}}
// okładki z sieci nie mają zapisanych proporcji
document.addEventListener("load",e=>{const i=e.target;if(i.tagName==="IMG"&&i.parentElement&&i.parentElement.classList.contains("cov")&&!i.parentElement.style.aspectRatio&&i.naturalWidth>20)i.parentElement.style.aspectRatio=Math.max(.5,Math.min(1.5,i.naturalWidth/i.naturalHeight))},true);
async function cropEditor(id){const b=books.get(id);if(!b||!b.coverData)return;let raw=b.coverRaw||b.coverData,img=await loadImg(raw),q=(b.coverRaw&&b.coverQ?b.coverQ:findQuad(img)).map(p=>[...p]),light=b.coverRaw?b.coverLight!==false:false;
 const el=$("#crop");const close=()=>{el.classList.remove("on");el.innerHTML="";popLayer("crop")};
 el.innerHTML=`<h3>${esc(t("cvH"))}</h3><div class="cr-stage"><div class="cr-box" id="crBox"><img id="crImg" alt=""><svg id="crSvg" viewBox="0 0 100 100" preserveAspectRatio="none"><path id="crDim"/><polygon id="crPoly"/></svg>${[0,1,2,3].map(i=>`<i class="cr-h" data-i="${i}"></i>`).join("")}<div class="cr-loupe" id="crLoupe"><b></b></div></div></div>
  <div class="cr-tools"><button class="btn sm ghost" id="crAuto">${ico("sparkle")}${esc(t("cvAuto"))}</button><button class="btn sm ghost" id="crAll">${ico("image")}${esc(t("cvAll"))}</button><button class="btn sm ghost" id="crRot">${ico("rotate")}${esc(t("cvRot"))}</button></div>
  <label class="cr-light"><input type="checkbox" id="crLight" ${light?"checked":""}><span>${esc(t("cvLight"))}</span></label>
  <div class="btnrow2"><button class="btn ghost" id="crNo">${esc(t("cancel"))}</button><button class="btn primary" id="crOk">${esc(t("save"))}</button></div>`;
 const box=$("#crBox"),im=$("#crImg"),lp=$("#crLoupe");
 const fit=()=>{const st=el.querySelector(".cr-stage").getBoundingClientRect(),k=Math.min((st.width-36)/img.naturalWidth,(st.height-36)/img.naturalHeight);box.style.width=img.naturalWidth*k+"px";box.style.height=img.naturalHeight*k+"px"};
 const draw=()=>{const P=q.map(p=>p.map(v=>(v*100).toFixed(2)).join(","));$("#crPoly").setAttribute("points",P.join(" "));$("#crDim").setAttribute("d",`M0,0H100V100H0Z M${P.join("L")}Z`);box.querySelectorAll(".cr-h").forEach(h=>{const p=q[+h.dataset.i];h.style.left=p[0]*100+"%";h.style.top=p[1]*100+"%"})};
 const show=()=>{im.src=raw;fit();draw()};
 el.classList.add("on");pushLayer("crop",close);show();
 box.querySelectorAll(".cr-h").forEach(h=>{let o=null;const i=+h.dataset.i;
  h.addEventListener("pointerdown",e=>{e.preventDefault();h.setPointerCapture(e.pointerId);const r=box.getBoundingClientRect();o=[q[i][0]-(e.clientX-r.left)/r.width,q[i][1]-(e.clientY-r.top)/r.height];mv(e)});
  const mv=e=>{if(!o)return;const r=box.getBoundingClientRect(),z=3;const lim=(v,a,c)=>Math.max(a,Math.min(c,v));const L=i===0||i===3,T=i<2;q[i]=[lim((e.clientX-r.left)/r.width+o[0],L?0:.35,L?.65:1),lim((e.clientY-r.top)/r.height+o[1],T?0:.35,T?.65:1)];draw();
   lp.classList.add("on");lp.style.left=L?"auto":"8px";lp.style.right=L?"8px":"auto";lp.style.backgroundImage=`url("${raw}")`;lp.style.backgroundSize=`${r.width*z}px ${r.height*z}px`;lp.style.backgroundPosition=`${52-q[i][0]*r.width*z}px ${52-q[i][1]*r.height*z}px`};
  h.addEventListener("pointermove",mv);const up=()=>{o=null;lp.classList.remove("on")};h.addEventListener("pointerup",up);h.addEventListener("pointercancel",up)});
 $("#crAuto").onclick=()=>{q=findQuad(img);hap();draw()};$("#crAll").onclick=()=>{q=[[0,0],[1,0],[1,1],[0,1]];hap();draw()};
 $("#crRot").onclick=async()=>{const c=document.createElement("canvas");c.width=img.naturalHeight;c.height=img.naturalWidth;const x=c.getContext("2d");x.translate(c.width,0);x.rotate(Math.PI/2);x.drawImage(img,0,0);raw=c.toDataURL("image/jpeg",.9);img=await loadImg(raw);q=findQuad(img);hap();show()};
 $("#crNo").onclick=close;
 $("#crOk").onclick=async()=>{const x=books.get(id);const lt=$("#crLight").checked;close();if(!x)return;const src=x.coverSrc;await takeCover(x,raw,{quad:q,light:lt});if(src)x.coverSrc=src;await dbPut(x);hap("ok");toast(t("saved"))}}

/* ---------- Toast i okna ---------- */
let toastT;
function toast(msg,action,fn,ms=3200){$("#toastTxt").textContent=msg;const b=$("#toastBtn");b.hidden=!action;b.textContent=action||"";b.onclick=()=>{$("#toast").classList.remove("on");fn&&fn()};$("#toast").classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>$("#toast").classList.remove("on"),action?5200:ms)}
function dialog({icon="alert",title,text="",book=null,buttons}){return new Promise(res=>{
 $("#dlgIn").innerHTML=`<div class="dlg-ic">${ico(icon)}</div><h3>${esc(title)}</h3>${text?`<p>${esc(text)}</p>`:""}${book?`<div class="dlg-book">${coverHtml(book)}<div><b>${esc(bTitle(book))}</b><small>${esc([who(book),edTxt(book)].filter(Boolean).join(" · "))}</small></div></div>`:""}<div class="dlg-btns">${buttons.map((b,i)=>`<button class="btn ${b.cls||""}" data-i="${i}">${esc(b.label)}</button>`).join("")}</div>`;
 const close=v=>{$("#dlg").classList.remove("on");popLayer("dlg");res(v)};
 $$("#dlgIn [data-i]").forEach(x=>x.onclick=()=>close(buttons[+x.dataset.i].value));
 $("#dlg").classList.add("on");pushLayer("dlg",()=>close(null));
})}

/* ---------- Warstwy i przycisk Wstecz ---------- */
const layers=[];
function pushLayer(id,close){layers.push({id,close})}
function popLayer(id){const i=layers.map(l=>l.id).lastIndexOf(id);if(i>=0)layers.splice(i,1)}
function back(){const l=layers[layers.length-1];if(l){l.close();return true}if(curView!=="v-shelf"){showView("v-shelf");return true}return false}
if(P.App)P.App.addListener("backButton",()=>{if(!back())P.App.exitApp()});
function openSheet(id){$("#scrim").classList.add("on");$("#"+id).classList.add("on");$("#"+id).scrollTop=0;pushLayer(id,()=>closeSheet(id))}
function closeSheet(id){$("#"+id).classList.remove("on");popLayer(id);if(!$$(".sheet.on").length)$("#scrim").classList.remove("on");if(id==="addSheet"){$("#fab").classList.remove("open");dropDraft(true)}}
$("#scrim").onclick=()=>{const s=$$(".sheet.on").pop();if(s)closeSheet(s.id)};
// przeciąganie panelu w dół
$$(".sheet").forEach(sh=>{let y0=null,dy=0;sh.addEventListener("touchstart",e=>{if(sh.scrollTop>0)return;y0=e.touches[0].clientY;dy=0;sh.style.transition="none"},{passive:true});
 sh.addEventListener("touchmove",e=>{if(y0===null)return;dy=Math.max(0,e.touches[0].clientY-y0);sh.style.transform=`translateY(${dy}px)`},{passive:true});
 sh.addEventListener("touchend",()=>{if(y0===null)return;sh.style.transition="";sh.style.transform="";if(dy>110)closeSheet(sh.id);y0=null})});

/* ---------- Widoki ---------- */
let curView="v-shelf";
function showView(v){if(v===curView){window.scrollTo({top:0,behavior:"smooth"});return}
 curView=v;$$(".view").forEach(s=>s.classList.toggle("on",s.id===v));$$("#tabbar [data-v]").forEach(b=>b.classList.toggle("on",b.dataset.v===v));window.scrollTo(0,0);hap();
if(typeof bobDraw==="function"){if(v==="v-boblio")bobNews=false;bobDraw()}
 if(v==="v-boblio")setTimeout(()=>$("#log").lastElementChild?.scrollIntoView({block:"end"}),60)}
$$("#tabbar [data-v]").forEach(b=>b.onclick=()=>showView(b.dataset.v));
function moveInd(seg){const on=seg.querySelector("button.on"),ind=seg.querySelector(".seg-ind");if(!on||!ind)return;ind.style.width=on.offsetWidth+"px";ind.style.transform=`translateX(${on.offsetLeft-4}px)`}
let hideT=0;window.addEventListener("scroll",()=>{const y=window.scrollY;$("#tabbar").classList.toggle("hide",y>hideT+8&&y>200&&curView!=="v-boblio");hideT=y},{passive:true});

/* ---------- Półki ---------- */
let shelfMode="lib",sortBy=localStorage.getItem("lib_sort")||"author",viewMode=localStorage.getItem("lib_view")||"grid";
const col=()=>new Intl.Collator(LG==="ru"?"ru":"pl",{sensitivity:"base"});
function authKey(b){const a=list(b.authors)[0]||list(b.editors)[0]||"";if(!a)return b.title||"~";const p=a.trim().split(/\s+/);return p.length>1?p[p.length-1]+" "+p.slice(0,-1).join(" "):a}
function greet(){const h=new Date().getHours();return t(h<12?"hi_m":h<18?"hi_a":"hi_e")}
function renderStats(){const own=[...books.values()].filter(b=>!b.wish);const nq=[...pages.values()].reduce((n,x)=>n+list(x.quotes).length,0);const todo=own.filter(b=>b.isbn&&!b.title).length;
 $("#hello").textContent=greet();
 $("#stats").innerHTML=`<span class="stat"><b>${own.length}</b> ${esc(t("nBooks"))}</span><span class="stat"><b>${nq}</b> ${esc(t("nQuotes"))}</span>${todo?`<span class="stat"><b>${todo}</b> ${esc(t("nTodo"))}</span>`:""}`;
 $("#nLib").textContent=own.length;$("#nWish").textContent=books.size-own.length||"";
 const q=[...books.values()].filter(b=>b.isbn&&!b.title).length;$("#queueBanner").hidden=!q||!navigator.onLine;$("#queueTxt").textContent=`${t("queue")} ${q}`}
function renderShelf(){
 const q=$("#q").value.trim().toLowerCase();
 let arr=[...books.values()].filter(b=>shelfMode==="wish"?b.wish:!b.wish);
 if(fil)arr=arr.filter(b=>filMatch(fil,b));
 const total=arr.length;drawFilBar();drawOwned();const own=b=>shelfMode==="wish"&&ownedFor(b).length?`<em class="own">${esc(t("owTag"))}</em>`:"";
 if(q)arr=arr.filter(b=>matchScore(q,bookHay(b))===1);
 const C=col();const key=b=>sortBy==="author"?authKey(b):(b.title_tr||b.title||"~");
 if(sortBy==="added")arr.sort((a,b)=>(b.created||"").localeCompare(a.created||""));
 else if(sortBy==="year")arr.sort((a,b)=>(parseInt(b.year)||0)-(parseInt(a.year)||0)||C.compare(a.title||"",b.title||""));
 else arr.sort((a,b)=>C.compare(key(a),key(b))||C.compare(a.title||"",b.title||""));
 if(fil&&fil.type.startsWith("phd_")&&fil.type!=="phd_rel"){const R={p:0,w:1,t:2,n:3};arr.sort((a,b)=>(R[a.phd?.rel]??4)-(R[b.phd?.rel]??4))}
 $$("#sortChips [data-s]").forEach(b=>b.classList.toggle("on",b.dataset.s===sortBy));
 $$("#vSeg [data-vm]").forEach(b=>b.classList.toggle("on",b.dataset.vm===viewMode));$("#sortChips").classList.toggle("mapmode",viewMode==="map");
 const el=$("#shelf");
 if(!arr.length&&!(viewMode==="map"&&q)){const [h,p]=q?["emptyFindH","emptyFindP"]:shelfMode==="wish"?["emptyWishH","emptyWishP"]:["emptyLibH","emptyLibP"];
  el.className="";el.innerHTML=`<div class="empty stagger"><div class="em-ill"><img src="img/art.jpg" alt=""></div><h3>${esc(t(h))}</h3><p>${esc(t(p))}</p>${!q?`<button class="btn primary" id="emptyAdd">${ico("plus")}${esc(t("addH"))}</button>`:""}</div>`;
  const ea=$("#emptyAdd");if(ea)ea.onclick=()=>openAdd(shelfMode);return}
 if(viewMode==="map"){renderMap(arr,total);return}
 if(viewMode==="list"){let last="";el.className="lst";
  el.innerHTML=arr.map(b=>{let h="";if(sortBy==="author"||sortBy==="title"){const L=(key(b)[0]||"#").toUpperCase();if(L!==last){last=L;h=`<div class="letter">${esc(L)}</div>`}}
   return h+`<button class="lrow bk" data-id="${esc(b.id)}">${coverHtml(b)}<span class="lt"><b>${esc(bTitle(b))}</b><i>${esc(who(b))}</i>${own(b)}</span><span class="yr">${b.volume?`<span class="vol">t. ${esc(b.volume)}</span>`:""}${esc(b.year||"")}${origYear(b)?`<small class="oy">${esc(t("origS"))} ${origYear(b)}</small>`:""}</span></button>`}).join("")}
 else{el.className="grid";el.innerHTML=arr.map(b=>`<button class="bk" data-id="${esc(b.id)}"><span class="cvb">${coverHtml(b)}</span><b>${esc(bTitle(b))}</b><i>${esc(list(b.authors)[0]||list(b.editors)[0]||"")}</i>${own(b)}</button>`).join("")}
 el.querySelectorAll(".bk").forEach(x=>x.onclick=()=>openBook(x.dataset.id));
}
$("#q").addEventListener("input",renderShelf);
$$("#sortChips [data-s]").forEach(b=>b.onclick=()=>{sortBy=b.dataset.s;localStorage.setItem("lib_sort",sortBy);hap();renderShelf()});
$$("#vSeg [data-vm]").forEach(b=>b.onclick=()=>{if(viewMode===b.dataset.vm)return;viewMode=b.dataset.vm;localStorage.setItem("lib_view",viewMode);hap();$("#shelf").classList.remove("stagger");void $("#shelf").offsetWidth;$("#shelf").classList.add("stagger");renderShelf()});
$$("#shelfSeg [data-sm]").forEach(b=>b.onclick=()=>{shelfMode=b.dataset.sm;$$("#shelfSeg button").forEach(x=>x.classList.toggle("on",x===b));moveInd($("#shelfSeg"));hap();$("#shelf").classList.remove("stagger");void $("#shelf").offsetWidth;renderShelf()});
$("#queueBtn").onclick=()=>runQueue(true);


/* ---------- Mapa ---------- */
let WORLD=null,vb=null,mapSel=null;
const flag=a=>/^[A-Z]{2}$/.test(a)?String.fromCodePoint(...[...a].map(c=>127397+c.charCodeAt(0))):"";
const cName=a=>{try{return new Intl.DisplayNames([LG],{type:"region"}).of(a)}catch(e){return a}};
function mix(t){const A=[201,220,205],B=[35,80,58];return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(",")})`}
async function loadWorld(){if(!WORLD){try{WORLD=await (await fetch("img/world.json")).json()}catch(e){WORLD=null}}return WORLD}
function countByCountry(arr){const m=new Map();for(const b of arr)for(const c of new Set(list(b.countries).map(x=>x.toUpperCase())))m.set(c,(m.get(c)||[]).concat(b));return m}
async function renderMap(arr,total){
 const el=$("#shelf");el.className="";const W=await loadWorld();if(viewMode!=="map")return;
 const by=countByCountry(arr);const max=Math.max(1,...[...by.values()].map(v=>v.length));
 const without=arr.filter(b=>!list(b.countries).length);
 const ranked=[...by.entries()].sort((a,b)=>b[1].length-a[1].length);
 if(!W){el.innerHTML=`<div class="empty"><p>Mapa nie wczytała się.</p></div>`;return}
 const paths=W.c.map(c=>{const n=(by.get(c.a)||[]).length;return `<path class="c ${n?"has":""}" data-a="${c.a}" d="${c.d}" ${n?`style="fill:${mix(.25+.75*Math.sqrt(n/max))}"`:""}/>`}).join("");
 const lbls=ranked.map(([a,bs])=>{const c=W.c.find(x=>x.a===a);return c?`<text class="lbl" x="${c.c[0]}" y="${c.c[1]}">${bs.length}</text>`:""}).join("");
 el.innerHTML=`<div class="mapcard" id="mapcard"><svg class="world" id="world" preserveAspectRatio="xMidYMid meet"><path class="sea" d="${W.sphere}"/>${paths}<g id="lbls">${lbls}</g></svg>
  <div class="mapzoom"><button data-z="1.6" aria-label="Przybliż">+</button><button data-z="0.62" aria-label="Oddal">−</button><button data-z="0" aria-label="Cała mapa">${ico("globe")}</button></div>
  <div class="maplegend">1<i></i>${max}</div></div>
  ${without.length?`<div class="nudge">${ico("map")}<div><b>${esc(t("mapNoCountry"))}: ${without.length}</b>${esc(t("mapNoCountryP"))}</div><button class="btn sm" id="mapFill">${esc(t("mapFillB"))}</button></div>`:""}
  ${ranked.length?`<div class="crank stagger">${ranked.map(([a,bs])=>`<button class="crow" data-a="${a}"><span class="fl">${flag(a)}</span><b>${esc(cName(a))}</b><span class="bar"><i style="width:${Math.round(100*bs.length/max)}%"></i></span><small>${bs.length}</small></button>`).join("")}</div>`:`<div class="empty"><h3>${esc(t("mapEmptyH"))}</h3><p>${esc(t("mapEmptyP"))}</p></div>`}`;
 const svg=$("#world");
 // początkowy kadr: kraje z książkami
 if(!vb){let bb=null;for(const [a] of ranked){const p=svg.querySelector(`path[data-a="${a}"]`);if(!p)continue;const r=p.getBBox();if(r.width>400)continue;bb=bb?{x1:Math.min(bb.x1,r.x),y1:Math.min(bb.y1,r.y),x2:Math.max(bb.x2,r.x+r.width),y2:Math.max(bb.y2,r.y+r.height)}:{x1:r.x,y1:r.y,x2:r.x+r.width,y2:r.y+r.height}}
  vb=bb?fitVB(bb.x1-40,bb.y1-30,bb.x2-bb.x1+80,bb.y2-bb.y1+60):{x:0,y:0,w:W.w,h:W.h}}
 applyVB();wireMap(svg,by);
 $$("#shelf .crow").forEach(b=>b.onclick=()=>countrySheet(b.dataset.a,by.get(b.dataset.a)));
 const mf=$("#mapFill");if(mf)mf.onclick=()=>assignCountries(without);
}
function fitVB(x,y,w,h){const ar=0.82;if(h/w<ar){const nh=w*ar;y-=(nh-h)/2;h=nh}else{const nw=h/ar;x-=(nw-w)/2;w=nw}return{x,y,w,h}}
function applyVB(){const svg=$("#world");if(!svg||!vb)return;const W=WORLD;vb.w=Math.min(Math.max(vb.w,40),W.w*1.1);vb.h=vb.w*0.82;vb.x=Math.min(Math.max(vb.x,-vb.w*.3),W.w-vb.w*.7);vb.y=Math.min(Math.max(vb.y,-vb.h*.3),W.h-vb.h*.7);
 svg.setAttribute("viewBox",`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);const k=vb.w/1000;$$("#lbls text").forEach(x=>{x.style.fontSize=(Math.max(3,32*k))+"px";x.style.strokeWidth=(Math.max(.8,7*k))+"px"})}
function zoomAt(f,cx,cy){const nw=vb.w/f,nh=nw*0.82;vb.x=cx-(cx-vb.x)*(nw/vb.w);vb.y=cy-(cy-vb.y)*(nh/vb.h);vb.w=nw;vb.h=nh;applyVB()}
function wireMap(svg,by){
 const pts=new Map();let moved=0,pinch0=null;
 const toSvg=(x,y)=>{const r=svg.getBoundingClientRect();const s=Math.max(vb.w/r.width,vb.h/r.height);return[vb.x+(x-r.left-(r.width-vb.w/s)/2)*s,vb.y+(y-r.top-(r.height-vb.h/s)/2)*s]};
 svg.addEventListener("pointerdown",e=>{svg.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(pts.size===2){const [a,b]=[...pts.values()];pinch0={d:Math.hypot(a[0]-b[0],a[1]-b[1]),w:vb.w}}});
 svg.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;const p0=pts.get(e.pointerId);const dx=e.clientX-p0[0],dy=e.clientY-p0[1];pts.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
  if(pts.size===1){const r=svg.getBoundingClientRect();const s=Math.max(vb.w/r.width,vb.h/r.height);vb.x-=dx*s;vb.y-=dy*s;applyVB()}
  else if(pts.size===2&&pinch0){const [a,b]=[...pts.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);const [cx,cy]=toSvg((a[0]+b[0])/2,(a[1]+b[1])/2);zoomAt(vb.w/(pinch0.w*pinch0.d/d),cx,cy)}});
 const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch0=null;
  if(moved<8&&e.type==="pointerup"){const tg=document.elementFromPoint(e.clientX,e.clientY);const a=tg&&tg.dataset&&tg.dataset.a;if(a&&by.has(a))countrySheet(a,by.get(a))}};
 svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",up);
 svg.addEventListener("wheel",e=>{e.preventDefault();const [cx,cy]=toSvg(e.clientX,e.clientY);zoomAt(e.deltaY<0?1.25:0.8,cx,cy)},{passive:false});
 $$(".mapzoom [data-z]").forEach(b=>b.onclick=()=>{const z=+b.dataset.z;hap();if(!z){vb={x:0,y:0,w:WORLD.w,h:WORLD.h};applyVB();return}zoomAt(z,vb.x+vb.w/2,vb.y+vb.h/2)});
}
function countrySheet(a,bs){hap();$$("#world path.sel").forEach(p=>p.classList.remove("sel"));const p=$(`#world path[data-a="${a}"]`);if(p){p.classList.add("sel");p.parentNode.insertBefore(p,$("#lbls"))}
 const C=col();bs=[...bs].sort((x,y)=>C.compare(authKey(x),authKey(y)));
 $("#menuIn").innerHTML=`<h3>${flag(a)} ${esc(cName(a))}</h3><p class="lead">${esc(t("myBooks"))}: ${bs.length}</p><div class="sheetbooks">${bs.map(b=>`<button class="lrow" data-id="${esc(b.id)}">${coverHtml(b)}<span class="lt"><b>${esc(bTitle(b))}</b><i>${esc(who(b))}</i></span><span class="yr">${esc(b.year||"")}${origYear(b)?`<small class="oy">${esc(t("origS"))} ${origYear(b)}</small>`:""}</span></button>`).join("")}</div>`;
 openSheet("menuSheet");$$("#menuIn .lrow").forEach(x=>x.onclick=()=>{closeSheet("menuSheet");openBook(x.dataset.id)})}
async function assignCountries(arr){
 if(!localStorage.getItem("lib_key")){toast(t("noKey"));return}if(!navigator.onLine){toast(t("offlineQ"));return}
 const btn=$("#mapFill");if(btn){btn.disabled=true;btn.innerHTML='<i class="spin" style="border-top-color:#fff"></i>'}
 let n=0;
 try{for(let i=0;i<arr.length;i+=40){const part=arr.slice(i,i+40).map(b=>({id:b.id,tytul:b.title,podtytul:b.subtitle||"",tom:b.volume||"",autor:who(b),tematy:list(b.tags).join(", ")}));
   const r=await claude({max_tokens:3000,messages:[{role:"user",content:`Dla każdej książki podaj kraje lub regiony, których dotyczy jej treść (nie kraj wydania ani autora), jako kody ISO 3166-1 alfa-2, najwyżej 4 na książkę. Krym, Donbas i inne okupowane ziemie Ukrainy to UA. Abchazja i Osetia Południowa to GE. Gdy książka nie dotyczy konkretnego kraju, zwróć pustą listę. Odpowiedz wyłącznie JSON w postaci {"<id>":["GE","AM"]}.\n\n${JSON.stringify(part)}`}]});
   const txt=r.content.filter(c=>c.type==="text").map(c=>c.text).join("");const m=txt.match(/\{[\s\S]*\}/);if(!m)continue;const j=JSON.parse(m[0]);
   for(const [id,cs] of Object.entries(j)){const b=books.get(id);const v=list(cs).map(x=>x.toUpperCase()).filter(x=>/^[A-Z]{2}$/.test(x));if(b&&v.length&&!list(b.countries).length){b.countries=v;await dbPut(b);n++}}}
  hap("ok");toast(`${t("mapFilled")} ${n}`)}
 catch(e){toast(errMsg(e))}finally{renderShelf()}}

/* ---------- Karta książki ---------- */
const FIELDS=["title","subtitle","authors","editors","translators","publisher","place","year","edition","reprint_of","title_orig","volume","series","isbn","pages_total","tags","countries","room","rack","shelf","notes"];
const FL={title:"f_title",subtitle:"f_subtitle",authors:"f_authors",editors:"f_editors",translators:"f_translators",publisher:"f_publisher",place:"f_place",year:"f_year",edition:"f_edition",reprint_of:"f_reprint",title_orig:"f_orig",volume:"f_volume",series:"f_series",isbn:"f_isbn",pages_total:"f_pages",tags:"f_tags",countries:"f_countries",room:"f_room",rack:"f_rack",shelf:"f_shelf",notes:"f_notes"};
const ARR=["authors","editors","translators","tags","countries"];
let cur=null,bookTab="info";const bstat={};const readingPg={};
function openBook(id,tab="info"){cur=id;bookTab=tab;drawBook();const pg=$("#book");pg.scrollTop=0;pg.classList.add("on");pg.setAttribute("aria-hidden","false");$("#tabbar").classList.add("hide");hap();
 if(!layers.some(l=>l.id==="book"))pushLayer("book",closeBook)}
function closeBook(){$("#book").classList.remove("on");$("#book").setAttribute("aria-hidden","true");popLayer("book");cur=null;$("#tabbar").classList.remove("hide")}
$("#bBack").onclick=()=>back();
function setStatus(id,msg,busy=false){bstat[id]={msg,busy};if(cur===id){const s=$("#bStatus");if(s)s.innerHTML=msg?`${busy?'<i class="spin"></i>':ico("check")}<span>${esc(msg)}</span>`:""}}
function drawBook(){
 const b=books.get(cur);if(!b){closeBook();return}
 const bg=$("#bhBg");bg.style.backgroundImage=b.coverData?`url("${b.coverData}")`:"";bg.style.backgroundColor=hashC(b.title||b.isbn)[1];
 $("#bCover").innerHTML=`<span class="b3d ${b3dId===b.id?"":"in"}"><i class="pg"></i>${coverHtml(b)}</span>`+(b.coverData?`<button class="camhint crop" id="bCrop" aria-label="${esc(t("cvEdit"))}">${ico("crop")}</button>`:"")+`<span class="camhint">${ico("camera")}</span><input id="cvIn" type="file" accept="image/*" capture="environment" hidden>`;
 b3dId=b.id;const bc=$("#bCrop");if(bc)bc.onclick=e=>{e.preventDefault();e.stopPropagation();cropEditor(b.id)};
 $("#cvIn").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;const x=books.get(cur);await takeCover(x,await fileToData(f,900));await dbPut(x);hap("ok");toast(t("cvCut"),t("cvFix"),()=>cropEditor(x.id))};
 $("#bTitle").textContent=bTitle(b);$("#bAuth").innerHTML=(list(b.authors).length?list(b.authors):list(b.editors)).map(a=>fbtn("person",a,a,"hlink")).join(", ");$("#bMeta").textContent=[edTxt(b),b.pages_total&&(b.pages_total+" s.")].filter(Boolean).join(" · ");
 $("#bBadges").innerHTML=(b.wish?`<span class="badge wish">${ico("cart")}${esc(t("wishBadge"))}</span>`:"")+((b.status||"todo")!=="ok"?`<span class="badge">${esc(t("st_"+(b.status||"todo")))}</span>`:"");
 const nq=quotesOf(cur);$("#bQn").textContent=nq||"";
 $$("#btabs button").forEach(x=>x.classList.toggle("on",x.dataset.bt===bookTab));requestAnimationFrame(()=>moveInd($("#btabs")));
 $("#bfoot").hidden=bookTab==="edit"||!!b.wish;
 const body=$("#bbody");
 if(bookTab==="info")body.innerHTML=infoTab(b);else if(bookTab==="quotes")body.innerHTML=quotesTab(b);else body.innerHTML=editTab(b);
 body.firstElementChild&&body.classList.add("stagger");
 wireBook(b);
 setStatus(cur,bstat[cur]?.msg||"",bstat[cur]?.busy);
}
function infoTab(b){
 const sm=similar(b).filter(x=>!x.wish===!b.wish);const ow=ownedFor(b);const tags=list(b.tags),cs=list(b.countries);const dn=typeof Intl.DisplayNames==="function"?new Intl.DisplayNames([LG],{type:"region"}):null;
 const loc=[b.room,b.rack&&(t("f_rack")+" "+b.rack),b.shelf&&(t("f_shelf")+" "+b.shelf)].filter(Boolean).join(" · ");
 return `<div class="status-line" id="bStatus"></div>
 ${sm.filter(x=>!twins(b).includes(x)).length?`<div class="warn">${ico("alert")}<div>${esc(t("otherEd"))}: ${sm.map(x=>`<a href="#" data-sim="${esc(x.id)}">${esc(bTitle(x))}</a> (${esc(edTxt(x)||"?")})`).join("; ")}</div></div>`:""}
 ${(()=>{const tw=twins(b);return tw.length?`<div class="nudge">${ico("book")}<div><b>${esc(t("twinH"))}</b>${tw.map(x=>`<a href="#" data-sim="${esc(x.id)}">${esc(bTitle(x))}</a>`).join("; ")}. ${esc(t("twinP"))}</div><button class="btn sm" id="bTwin">${esc(t("twinB"))}</button></div>`:""})()}
 ${ow.length?`<div class="nudge">${ico("book")}<div><b>${esc(t("owHave"))}</b>${ow.map(x=>`<a href="#" data-sim="${esc(x.id)}">${esc(bTitle(x))}</a> (${esc(edTxt(x)||"?")})`).join("; ")}</div><button class="btn sm" id="bOwDel">${esc(t("owDel"))}</button></div>`:""}
 ${b.wish?`<button class="btn big" id="bBought">${ico("check")}${esc(t("bought"))}</button><div style="height:12px"></div>`:""}
 ${!isDone(b)&&(b.isbn||b.title)?`<div class="nudge">${ico("sparkle")}<div><b>${esc(t("nudgeFillH"))}</b>${esc(t("nudgeFillP"))}</div><button class="btn sm" id="bFill">${esc(t("nudgeFillB"))}</button></div>`:""}
 ${(b.status||"todo")!=="ok"||!b.publisher||!b.place?`<button class="btn ghost big" id="bPhotos" style="margin-bottom:12px">${ico("camera")}${esc(t("addPhotosThis"))}</button>`:""}
 ${b.title?`<div class="card"><h4>${esc(t("footnote"))}</h4><div class="cite">${esc(cite(b))}</div><div class="actions"><button class="btn ghost sm" id="bCite">${ico("copy")}${esc(t("copyCite"))}</button></div></div>`:""}
${b.title?phdCard(b):""}
 <div class="card"><h4>${esc(t("facts"))}</h4><dl class="facts">${[["f_publisher",b.publisher&&fbtn("publisher",b.publisher,null,"flink")],["f_place",b.place&&esc(b.place)],["f_year",b.year&&esc(b.year)],["f_edition",b.edition&&esc(b.edition)],["f_orig",b.title_orig&&esc(b.title_orig)],["f_reprint",b.reprint_of&&esc(b.reprint_of)],["f_volume",b.volume&&esc(b.volume)],["f_series",b.series&&fbtn("series",b.series,null,"flink")],["f_translators",list(b.translators).map(x=>fbtn("person",x,null,"flink")).join(", ")],["f_editors",list(b.editors).map(x=>fbtn("person",x,null,"flink")).join(", ")],["f_pages",b.pages_total&&esc(b.pages_total)],["f_lang",LANGS[b.language]&&fbtn("lang",b.language,LANGS[b.language],"flink")],["f_isbn",b.isbn&&esc(b.isbn)]].filter(x=>x[1]).map(([k,v])=>`<dt>${esc(t(k).replace(/ \(.*\)/,""))}</dt><dd>${v}</dd>`).join("")||`<dd style="grid-column:1/3;color:var(--mut)">—</dd>`}</dl></div>
 ${tags.length||cs.length?`<div class="card"><h4>${esc(t("subjects"))}</h4><div class="tags">${tags.map(x=>fbtn("tag",x)).join("")}${cs.map(c=>fbtn("country",c,flag(c)+" "+(dn?dn.of(c):c))).join("")}</div></div>`:""}
 ${loc?`<div class="card"><h4>${esc(t("where"))}</h4>${esc(loc)}</div>`:""}
 ${b.notes?`<div class="card"><h4>${esc(t("notes"))}</h4><div style="white-space:pre-wrap">${esc(b.notes)}</div></div>`:""}`}
function quotesTab(b){
 const ps=pagesOf(b.id);const rd=readingPg[b.id];
 const head=rd?`<div class="reading"><i class="spin"></i>${esc(t("readingPage"))}</div>`:"";
 if(!ps.length)return head+`<div class="empty"><div class="em-ill"><img src="img/art.jpg" alt=""></div><h3>${esc(t("emptyBQH"))}</h3><p>${esc(t("emptyBQP"))}</p></div>`;
 return head+ps.map(x=>{const qs=list(x.quotes);return `<div class="qcard"><div style="display:flex;gap:8px;align-items:center"><button class="pchip" data-pn="${esc(x.id)}">s. ${esc(x.page||"?")}</button><span style="color:var(--mut);font-size:13px;flex:1">${esc(x.note||"")}</span><button class="ico" data-dp="${esc(x.id)}" aria-label="Usuń">${ico("trash")}</button></div>
  ${qs.map((q,i)=>`<blockquote style="margin-top:10px">${esc(q)}</blockquote><div class="qa"><button data-cq="${esc(x.id)}" data-i="${i}">${ico("copy")}${esc(t("copyQ"))}</button></div>`).join("")}
  ${x.text?`<div class="ptext" data-tx>${esc(x.text)}</div><div class="qa"><button data-more>${ico("book")}${esc(t("fullPage"))}</button><button data-cp="${esc(x.id)}">${ico("copy")}${esc(t("copyCite"))}</button></div>`:""}</div>`}).join("")}
function editTab(b){const af=list(b.autofilled);
 const fld=k=>{const v=ARR.includes(k)?list(b[k]).join("; "):(b[k]||"");return `<label class="f">${esc(t(FL[k]))}</label>${k==="notes"?`<textarea class="inp" id="e_${k}">${esc(v)}</textarea>`:`<input class="inp ${af.includes(k)?"gold-o":""}" id="e_${k}" value="${esc(v)}">`}`};
 return `<div class="card">${["title","subtitle","authors","editors","translators"].map(fld).join("")}</div>
 <div class="card"><div class="two"><div>${fld("publisher")}</div><div>${fld("place")}</div><div>${fld("year")}</div><div>${fld("edition")}</div><div>${fld("volume")}</div><div></div><div>${fld("pages_total")}</div><div>${fld("isbn")}</div></div>${fld("title_orig")}${fld("reprint_of")}${fld("series")}
  <label class="f">${esc(t("f_lang"))}</label><select class="inp" id="e_language"><option value=""></option>${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${b.language===k?"selected":""}>${esc(v)}</option>`).join("")}</select></div>
 <div class="card">${fld("tags")}${fld("countries")}</div>
 ${(()=>{const p=b.phd||{};const inp=(id,lab,v)=>`<label class="f">${esc(lab)}</label><input class="inp" id="${id}" value="${esc(list(v).join("; "))}">`;return `<div class="card" id="phdEdit"><h4>${esc(t("phdH"))}</h4><label class="f">${esc(t("phdRel"))}</label><select class="inp" id="e_phd_rel"><option value=""></option>${Object.entries(PHD_REL).map(([k,v])=>`<option value="${k}" ${p.rel===k?"selected":""}>${esc(v)}</option>`).join("")}</select>${inp("e_phd_ch",t("phdCh")+" (I; IV; VII)",p.ch)}${inp("e_phd_h",t("phdHyp")+" (H1; H4)",p.h)}${inp("e_phd_reg",t("phdReg")+" (carski; radziecki; putinowski; 1991-1993)",p.reg)}${inp("e_phd_cases",t("phdCases"),p.cases)}<label class="f">${esc(t("phdNote"))}</label><textarea class="inp" id="e_phd_note">${esc(p.note||"")}</textarea></div>`})()}
 <div class="card"><div class="two"><div>${fld("room")}</div><div>${fld("rack")}</div></div>${fld("shelf")}${fld("notes")}
  <label class="f">${esc(t("f_status"))}</label><select class="inp" id="e_status">${["todo","check","ok"].map(s=>`<option value="${s}" ${(b.status||"todo")===s?"selected":""}>${esc(t("st_"+s))}</option>`).join("")}</select></div>
 <button class="btn big" id="bSave">${ico("check")}${esc(t("save"))}</button>`}
function wireBook(b){
 $$("#bbody [data-sim]").forEach(a=>a.onclick=e=>{e.preventDefault();openBook(a.dataset.sim)});
 const on=(s,f)=>{const el=$(s);if(el)el.onclick=f};
 on("#bCite",()=>copyTxt(cite(b)));
 on("#bFill",()=>describe(b.id,true));
 on("#bPhd",()=>assessPhd(b.id,true));
 on("#bPhdEd",()=>{bookTab="edit";drawBook();setTimeout(()=>$("#phdEdit")?.scrollIntoView({block:"start",behavior:"smooth"}),80)});
 on("#bTwin",async()=>{const o=twins(b)[0];if(!o)return;const a=await askText(t("whichVolThis"),"",b.volume||"",true,t("whichVolOther")+": "+bTitle(o),o.volume||"");if(!a)return;
  if(a[0]){b.volume=normVol(a[0]);await dbPut(b)}if(a[1]){o.volume=normVol(a[1]);await dbPut(o)}hap("ok");drawBook()});
 on("#bPhotos",()=>openPhotos(b.id,"book"));
 on("#bOwDel",async()=>{const id=b.id;back();await dbDel(id);hap("ok");toast(t("owDone"))});
 on("#bBought",async()=>{b.wish=false;b.created=new Date().toISOString();await dbPut(b);hap("ok");toast(t("movedLib"))});
 on("#bSave",async()=>{FIELDS.forEach(k=>{const el=$("#e_"+k);if(!el)return;const v=el.value.trim();b[k]=ARR.includes(k)?list(v).map(s=>k==="countries"?s.toUpperCase():s):k==="isbn"?cleanIsbn(v):v});
  {const rel=$("#e_phd_rel").value;const np={rel,ch:list($("#e_phd_ch").value).map(x=>x.toUpperCase()),h:list($("#e_phd_h").value).map(x=>x.toUpperCase()),reg:list($("#e_phd_reg").value),cases:list($("#e_phd_cases").value),note:$("#e_phd_note").value.trim()};
   const op=b.phd||{};const same=["rel","note"].every(k=>(op[k]||"")===np[k])&&["ch","h","reg","cases"].every(k=>list(op[k]).join("|")===np[k].join("|"));
   if(!same){if(!rel&&!np.note&&!np.ch.length)delete b.phd;else b.phd=Object.assign(np,{sure:true,by:"ty",at:new Date().toISOString()})}}
  b.language=$("#e_language").value;b.status=$("#e_status").value;if(b.status!=="ok"&&isDone(b))b.status="ok";b.autofilled=[];await dbPut(b);hap("ok");toast(t("saved"));bookTab="info";drawBook()});
 $$("#bbody [data-cq]").forEach(x=>x.onclick=()=>{const pg=pages.get(x.dataset.cq);copyTxt(`„${list(pg.quotes)[+x.dataset.i]}”\n${cite(b,pg.page)}`)});
 $$("#bbody [data-cp]").forEach(x=>x.onclick=()=>{const pg=pages.get(x.dataset.cp);copyTxt(cite(b,pg.page))});
 $$("#bbody [data-more]").forEach(x=>x.onclick=()=>x.closest(".qcard").querySelector("[data-tx]").classList.toggle("full"));
 $$("#bbody [data-dp]").forEach(x=>x.onclick=async()=>{const pg=pages.get(x.dataset.dp);await pgDel(pg.id);toast(t("deleted"),t("undo"),()=>pgPut(pg))});
 $$("#bbody [data-pn]").forEach(x=>x.onclick=async()=>{const pg=pages.get(x.dataset.pn);const v=await askText(t("pageNo"),"",pg.page||"",true,t("pageNote"),pg.note||"");if(v){pg.page=v[0];pg.note=v[1];await pgPut(pg)}});
}
$$("#btabs [data-bt]").forEach(x=>x.onclick=()=>{bookTab=x.dataset.bt;hap();drawBook();$("#btabs").scrollIntoView({block:"start",behavior:"smooth"})});
// dodawanie cytatu ze zdjęcia strony
$("#pIn").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f||!cur)return;const id=cur;
 if(!localStorage.getItem("lib_key")){toast(t("noKey"));return}if(!navigator.onLine){toast(t("offlineQ"));return}
 bookTab="quotes";readingPg[id]=true;drawBook();
 try{const img=await fileToData(f,1600);const b=books.get(id);const r=await readPage(img,b);
  const x={id:uid(),bookId:id,page:String(r.page||""),note:"",text:r.text||"",quotes:list(r.quotes||[]).filter(Boolean),image:await shrink(img,1100),created:new Date().toISOString()};
  await pgPut(x);hap("ok");toast(x.quotes.length?`${t("qSaved")} ${x.quotes.length}`:t("pageSaved"))}
 catch(err){toast(errMsg(err))}finally{delete readingPg[id];if(cur===id)drawBook()}};
function askText(title,lead,val="",short=false,title2="",val2=""){return new Promise(res=>{
 $("#dlgIn").innerHTML=`<h3>${esc(title)}</h3>${lead?`<p>${esc(lead)}</p>`:""}${short?`<input class="inp" id="at1" value="${esc(val)}" inputmode="numeric">`:`<textarea class="inp" id="at1">${esc(val)}</textarea>`}${title2?`<label class="f">${esc(title2)}</label><input class="inp" id="at2" value="${esc(val2)}">`:""}<div class="dlg-btns" style="margin-top:14px"><button class="btn" id="atOk">${esc(t("save"))}</button><button class="btn ghost" id="atNo">${esc(t("cancel"))}</button></div>`;
 const close=v=>{$("#dlg").classList.remove("on");popLayer("dlg");res(v)};
 $("#atOk").onclick=()=>close([$("#at1").value.trim(),title2?$("#at2").value.trim():""]);$("#atNo").onclick=()=>close(null);
 $("#dlg").classList.add("on");pushLayer("dlg",()=>close(null));setTimeout(()=>$("#at1").focus(),200)})}
// menu ⋯
$("#bMenu").onclick=()=>{const b=books.get(cur);if(!b)return;
 $("#menuIn").innerHTML=`<h3>${esc(bTitle(b))}</h3><p class="lead">${esc(who(b))}</p><div class="menu">
  ${(b.isbn||b.title)?`<button data-m="fill">${ico("globe")}${esc(t("m_fill"))}</button>`:""}
  <button data-m="photos">${ico("image")}${esc(t("m_readPage"))}</button>
  <label><button style="pointer-events:none">${ico("camera")}${esc(t("m_cover"))}</button><input id="mCover" type="file" accept="image/*" capture="environment" hidden></label>
  ${b.coverData?`<button data-m="crop">${ico("crop")}${esc(t("cvEdit"))}</button>`:""}
  <button data-m="type">${ico("pen")}${esc(t("m_typeQ"))}</button>
  ${!b.wish?`<button data-m="wish">${ico("cart")}${esc(t("m_toWish"))}</button>`:""}
  <button data-m="del" class="danger">${ico("trash")}${esc(t("m_del"))}</button></div>`;
 openSheet("menuSheet");
 const done=()=>closeSheet("menuSheet");
 $$("#menuIn [data-m]").forEach(x=>x.onclick=async()=>{const m=x.dataset.m;done();
  if(m==="fill")describe(b.id,true);
  if(m==="photos")openPhotos(b.id,"book");if(m==="crop")cropEditor(b.id);
  if(m==="type"){const v=await askText(t("typeQH"),t("typeQP"),"",false,t("pageNo"),"");if(v&&v[0]){await pgPut({id:uid(),bookId:b.id,page:v[1],note:"",text:"",quotes:[v[0]],created:new Date().toISOString()});bookTab="quotes";drawBook();hap("ok")}}
  if(m==="wish"){b.wish=true;await dbPut(b);toast(t("saved"))}
  if(m==="del"){const ps=pagesOf(b.id);closeBook();for(const p of ps)await pgDel(p.id);await dbDel(b.id);hap("heavy");toast(t("deleted"),t("undo"),async()=>{await dbPut(b);for(const p of ps)await pgPut(p)})}});
 $("#mCover").onchange=async e=>{const f=e.target.files[0];e.target.value="";done();if(!f)return;await takeCover(b,await fileToData(f,900));await dbPut(b);hap("ok");toast(t("cvCut"),t("cvFix"),()=>cropEditor(b.id))};
};

/* ---------- Wyszukiwanie opisu w katalogach ---------- */
async function fromEisbn(isbn){
 const x=await http(`https://e-isbn.pl/IsbnWeb/api.xml?isbn=${isbn}`,{type:"text"});
 const d=new DOMParser().parseFromString(x,"text/xml");const g=(n,el=d)=>el.getElementsByTagName(n);const v=(n,el=d)=>(g(n,el)[0]?.textContent||"").trim();
 if(!v("TitleText"))return null;
 const r={title:v("TitleText").replace(/\s*\((barwione|zdobione|ilustrowane)[^)]*\)\s*$/i,""),subtitle:v("Subtitle"),authors:[],editors:[],translators:[],publisher:v("PublisherName").replace(/^Wydawnictwo\s+/i,"").replace(/\s+Sp\.? z o\.?o\.?$/i,""),place:v("CityOfPublication"),edition:v("EditionNumber"),language:L3[v("LanguageCode")]||""};
 for(const c of g("Contributor")){const role=v("ContributorRole",c);let n=v("PersonName",c);if(!n){const inv=v("PersonNameInverted",c);n=inv.includes(",")?inv.split(",").slice(1).join(",").trim()+" "+inv.split(",")[0].trim():inv}if(!n)continue;
  if(role==="A01")r.authors.push(n);else if(role==="B01")r.editors.push(n);else if(role==="B06")r.translators.push(n)}
 for(const pd of g("PublishingDate")){const role=v("PublishingDateRole",pd),dt=v("Date",pd);if(role==="01"&&/^\d{4}/.test(dt)){r.year=dt.slice(0,4);break}}
 const firm=/wydawnictw|grupa wydawnicza|sp\. ?z o|spółka|s\.a\.|oficyna/i;r.authors=r.authors.filter(n=>!firm.test(n));
 const trim=x=>String(x||"").replace(/\s*[\/:;,]\s*$/,"").trim();r.subtitle=trim(r.subtitle);r.place=trim(r.place);r.title=trim(r.title);
 const imp=v("ImprintName");if(imp&&!firm.test(imp)&&imp.length<40)r.publisher=imp;
 for(const e of g("Extent")){if(["00","11"].includes(v("ExtentType",e))){r.pages_total=v("ExtentValue",e);break}}
 r.source="https://e-isbn.pl";return r}
async function fromOL(isbn){
 const j=await http(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`);const b=j&&j["ISBN:"+isbn];if(!b)return null;
 if(/[ĹÄĂ][^\s]/.test(b.title||""))return null;
 return {title:(b.title||"").replace(/\s*\[(książka|ksiazka|book)\]\s*$/i,"").replace(/\s+-\s+[^-]+$/,m=>(b.authors||[]).some(a=>m.includes(a.name))?"":m),subtitle:b.subtitle||"",authors:(b.authors||[]).map(a=>a.name),publisher:(b.publishers||[])[0]?.name||"",place:(b.publish_places||[])[0]?.name||"",year:(String(b.publish_date||"").match(/\d{4}/)||[""])[0],pages_total:b.number_of_pages?String(b.number_of_pages):"",coverUrl:b.cover?.large||b.cover?.medium||"",source:b.url||""}}
async function fromGB(isbn){
 const j=await http(`https://www.googleapis.com/books/v1/volumes?q=isbn:${isbn}`);const it=j&&j.items&&j.items[0];if(!it)return null;const v=it.volumeInfo||{};
 return {title:v.title||"",subtitle:v.subtitle||"",authors:v.authors||[],publisher:v.publisher||"",year:(String(v.publishedDate||"").match(/\d{4}/)||[""])[0],pages_total:v.pageCount?String(v.pageCount):"",language:v.language||"",coverUrl:(v.imageLinks?.thumbnail||"").replace("http://","https://").replace("&edge=curl",""),source:v.infoLink||""}}
async function fromClaude(isbn){
 if(!localStorage.getItem("lib_key"))return null;
 const r=await claude({messages:[{role:"user",content:`Ustal opis bibliograficzny wydania o ISBN ${isbn}. Szukaj w sieci (Biblioteka Narodowa, e-ISBN, WorldCat, Open Library, księgarnie). Bierz tylko dane ze stron z tym samym ISBN. Nazwiska w kolejności Imię Nazwisko. Tematy po polsku, kraje, których książka dotyczy, jako kody ISO 3166-1 alfa-2. Jeśli tytuł lub autorzy nie są zapisani alfabetem łacińskim (cyrylica, arabski, perski), w title_tr podaj transliterację tytułu, polskie tłumaczenie tytułu i łacińską pisownię nazwisk autorów, oddzielone średnikami. Jeśli to jeden z tomów lub części większego dzieła, podaj numer tomu w polu volume (cyfrą arabską) i nie dopisuj go do tytułu. Jeśli to tom wielotomowego dzieła, podaj numer tomu w polu volume (cyfrą arabską) i nie dopisuj go do tytułu. Jeśli książka jest przedrukiem, reprintem lub faksymile starszego wydania (np. widać reprodukcję dawnej strony tytułowej, dopisek „original title-page”, „first published” albo wydawca specjalizuje się w reprintach), w polach publisher, place, year i edition opisz obecne wydanie, a w polu reprint_of podaj wydanie pierwotne w postaci „miejsce, wydawca, rok”, np. „London, W. Bulmer and Co., 1800”. Dla zwykłych wydań i przekładów zostaw reprint_of puste. Jeśli książka jest przekładem, w polu title_orig podaj tytuł oryginału w języku oryginału, bez podtytułu, np. dla „Wielka Gra” Hopkirka „The Great Game”. Jeśli nie jest przekładem albo nie masz pewności, zostaw title_orig puste. Odpowiedz wyłącznie JSON: {"title":"","title_tr":"","volume":"","volume":"","subtitle":"","authors":[],"editors":[],"translators":[],"publisher":"","place":"","year":"","edition":"","reprint_of":"","title_orig":"","pages_total":"","language":"","tags":[],"countries":[],"source":""}`}],tools:[{type:"web_search_20250305",name:"web_search",max_uses:4}],max_tokens:1500});
 const txt=r.content.filter(c=>c.type==="text").map(c=>c.text).join("");const m=txt.match(/\{[\s\S]*\}/);return m?JSON.parse(m[0]):null}
async function coverFrom(urls){for(const u of urls){if(!u)continue;try{const b64=await http(u,{type:"blob"});if(!b64||b64.length<1500)continue;return await shrink("data:image/jpeg;base64,"+b64,560)}catch(e){}}return ""}
const busy=new Set();
async function describe(id,loud=false){
 const b=getB(id);if(!b||busy.has(id))return;const isbn=to13(b.isbn);
 if(!isbn){if(b.title)return describeByTitle(id,loud);setStatus(id,t("notFound"));return}
 if(!navigator.onLine){setStatus(id,t("offlineQ"));return}
 busy.add(id);bobBusy("d"+id,t("bobCat"));setStatus(id,t("searching"),true);
 try{
  // opis z sieci, który dotyczy wyraźnie innej książki niż odczytana ze zdjęć, odrzucamy
  const cyr=v=>/[а-я]/i.test(v||""),foreign=s=>!!(b.title&&s.title&&cyr(b.title)===cyr(s.title)&&otherBook(b,s));
  const src=[];const pl=/^97[89]83/.test(isbn);
  const res=await Promise.allSettled((pl?[fromEisbn,fromOL,fromGB]:[fromOL,fromGB,fromEisbn]).map(f=>f(isbn)));
  res.forEach(r=>{if(r.status==="fulfilled"&&r.value&&!foreign(r.value))src.push(r.value)});
  let tags=[],countries=[];
  try{const c=await fromClaude(isbn);if(c&&!foreign(c)){if(!src.some(s=>s.title))src.push(c);tags=list(c.tags);countries=list(c.countries)}}catch(e){}
  const x=getB(id);if(!x)return;const got=[];
  const put=(k,v)=>{const have=x[k];if(have&&(!Array.isArray(have)||have.length))return;if(Array.isArray(v)?v.length:v){x[k]=v;got.push(k)}};
  for(const s of src)for(const k of ["title","title_tr","volume","subtitle","authors","editors","translators","publisher","place","year","edition","reprint_of","title_orig","pages_total"])put(k,Array.isArray(s[k])?s[k].filter(Boolean):String(s[k]||"").trim());
  if(!x.language){const l=src.map(s=>s.language).find(Boolean)||(pl?"pl":"");if(l&&LANGS[l]){x.language=l;got.push("language")}}
  put("tags",tags);put("countries",countries.map(c=>String(c).toUpperCase()));
  if(!x.coverData){const cv=await coverFrom([...src.map(s=>s.coverUrl),`https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`]);if(cv){x.coverData=cv;x.coverSrc="sieć";got.push("cover")}}
  if(!x.source){const s=src.map(s=>s.source).find(Boolean);if(s)x.source=s}
  if(got.length){x.autofilled=got;x.status=isDone(x)?"ok":"check";await dbPut(x);setStatus(id,`${t("found")} ${got.length}`);
   const sm=similar(x);if(sm.length){hap("warn");if(loud||cur===id)dialog({icon:"alert",title:t("otherEdH"),text:t("otherEdP"),book:sm[0],buttons:[{label:t("ok"),value:1}]})}}
  else setStatus(id,t("notFound"));
  if(addRes===id)drawResult();
 }catch(e){setStatus(id,errMsg(e))}finally{busy.delete(id);bobDone("d"+id);if(cur===id)drawBook()}
 autoPhd(id)}
/* Książki bez ISBN (stare wydania, druki rosyjskie, zdjęcia bez metryczki): szukanie po tytule, autorze, wydawcy i roku */
function eqYear(a,b){return !a||!b||String(a).slice(0,4)===String(b).slice(0,4)}
function sameAuthor(b,arr){const su=list(b.authors).map(n=>fold(n).split(" ").pop()).filter(Boolean);if(!su.length)return true;const h=fold(list(arr).join(" "));return su.some(x=>h.split(" ").some(w=>tokMatch(x,w)))}
async function fromGBTitle(b){
 const ti=b.title,au=list(b.authors)[0]||"";const q=`intitle:${ti}${au?` inauthor:${au.split(" ").pop()}`:""}`;
 const j=await http(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&maxResults=10`);
 for(const it of (j&&j.items)||[]){const v=it.volumeInfo||{};const y=(String(v.publishedDate||"").match(/\d{4}/)||[""])[0];
  if(matchScore(ti,v.title||"")<.8||!sameAuthor(b,v.authors)||!eqYear(b.year,y))continue;
  const samePub=!b.publisher||!v.publisher||matchScore(b.publisher,v.publisher)>=.5;if(!samePub)continue;
  const ids=(v.industryIdentifiers||[]).map(i=>i.identifier);const isbn=(b.year&&y&&b.publisher&&v.publisher)?(ids.find(i=>i.length===13)||ids[0]||""):"";
  return {subtitle:v.subtitle||"",pages_total:v.pageCount?String(v.pageCount):"",language:v.language||"",isbn,coverUrl:(v.imageLinks?.thumbnail||"").replace("http://","https://").replace("&edge=curl",""),source:v.infoLink||""}}
 return null}
async function fromClaudeTitle(b){
 if(!localStorage.getItem("lib_key"))return null;
 const known=JSON.stringify({title:b.title,title_tr:b.title_tr||"",volume:b.volume||"",authors:list(b.authors),editors:list(b.editors),translators:list(b.translators),publisher:b.publisher||"",place:b.place||"",year:b.year||"",edition:b.edition||"",reprint_of:b.reprint_of||"",title_orig:b.title_orig||"",series:b.series||"",language:b.language||""});
 const r=await claude({messages:[{role:"user",content:`Mam w ręku książkę bez numeru ISBN w katalogu. Oto dane odczytane z niej: ${known}. Znajdź w sieci to samo wydanie (ten sam wydawca, miejsce i rok, jeśli są podane): katalogi Biblioteki Narodowej, NUKAT, WorldCat, Rosyjskiej Biblioteki Państwowej, Open Library, Google Books, antykwariaty i księgarnie. Uzupełnij tylko brakujące pola. Nie zmieniaj danych odczytanych z książki. ISBN podaj tylko wtedy, gdy znalazłeś dokładnie to wydanie, inaczej zostaw pusty. Liczbę stron podaj tylko z opisu tego wydania. Nazwiska w kolejności Imię Nazwisko. Tematy po polsku, kraje, których książka dotyczy, jako kody ISO 3166-1 alfa-2. Jeśli tytuł nie jest zapisany alfabetem łacińskim, w title_tr podaj transliterację tytułu, polskie tłumaczenie i łacińską pisownię nazwisk, oddzielone średnikami. Jeśli książka jest przedrukiem, reprintem lub faksymile starszego wydania (np. widać reprodukcję dawnej strony tytułowej, dopisek „original title-page”, „first published” albo wydawca specjalizuje się w reprintach), w polach publisher, place, year i edition opisz obecne wydanie, a w polu reprint_of podaj wydanie pierwotne w postaci „miejsce, wydawca, rok”, np. „London, W. Bulmer and Co., 1800”. Dla zwykłych wydań i przekładów zostaw reprint_of puste. Jeśli książka jest przekładem, w polu title_orig podaj tytuł oryginału w języku oryginału, bez podtytułu, np. dla „Wielka Gra” Hopkirka „The Great Game”. Jeśli nie jest przekładem albo nie masz pewności, zostaw title_orig puste. W polu match napisz "pewne", jeśli znalazłeś dokładnie to wydanie, "inne wydanie", jeśli tylko inne wydanie tego dzieła, albo "brak". Odpowiedz wyłącznie JSON: {"match":"","isbn":"","title_tr":"","subtitle":"","authors":[],"editors":[],"translators":[],"publisher":"","place":"","year":"","edition":"","reprint_of":"","title_orig":"","series":"","pages_total":"","language":"","tags":[],"countries":[],"source":""}`}],tools:[{type:"web_search_20250305",name:"web_search",max_uses:5}],max_tokens:1800});
 const txt=r.content.filter(c=>c.type==="text").map(c=>c.text).join("");const m=txt.match(/\{[\s\S]*\}/);return m?JSON.parse(m[0]):null}
async function describeByTitle(id,loud){
 const b=getB(id);if(!b||busy.has(id))return;
 if(!navigator.onLine){setStatus(id,t("offlineQ"));return}
 busy.add(id);bobBusy("t"+id,t("bobCat"));setStatus(id,t("searching"),true);let newIsbn=false;
 try{
  const [g,c]=await Promise.allSettled([fromGBTitle(b),fromClaudeTitle(b)]);const gb=g.status==="fulfilled"?g.value:null,cl=c.status==="fulfilled"?c.value:null;
  const x=getB(id);if(!x)return;const got=[];
  const put=(k,v)=>{const have=x[k];if(have&&(!Array.isArray(have)||have.length))return;if(ARR.includes(k)||Array.isArray(v)){v=list(v);if(k==="countries")v=v.map(s=>s.toUpperCase());if(!v.length)return}else{v=String(v??"").trim();if(!v)return}x[k]=v;got.push(k)};
  const sure=cl&&/pewne/i.test(cl.match||"");
  if(cl&&!/brak/i.test(cl.match||"")){
   const keys=sure?["title_tr","subtitle","authors","editors","translators","publisher","place","year","edition","reprint_of","title_orig","series","pages_total","tags","countries"]:["title_tr","title_orig","authors","tags","countries"];
   for(const k of keys)put(k,cl[k]);
   if(sure&&cl.isbn&&validIsbn(to13(cl.isbn))&&!x.isbn){const i13=to13(cl.isbn);if(![...books.values()].some(o=>o.id!==id&&o.isbn&&to13(o.isbn)===i13&&!diffVol(o,x))){x.isbn=i13;got.push("isbn");newIsbn=true}}
   if(!x.source&&cl.source)x.source=cl.source}
  if(gb){put("subtitle",gb.subtitle);put("pages_total",gb.pages_total);if(!x.isbn&&gb.isbn&&validIsbn(to13(gb.isbn))){x.isbn=to13(gb.isbn);got.push("isbn");newIsbn=true}if(!x.source&&gb.source)x.source=gb.source}
  if(!x.language){const l=[cl&&cl.language,gb&&gb.language].find(l=>l&&LANGS[l]);if(l){x.language=l;got.push("language")}}
  if(!x.coverData&&gb&&gb.coverUrl){const cv=await coverFrom([gb.coverUrl]);if(cv){x.coverData=cv;x.coverSrc="sieć";got.push("cover")}}
  if(got.length){x.autofilled=[...new Set([...list(x.autofilled),...got])];x.status=isDone(x)?"ok":"check";await dbPut(x);setStatus(id,`${t("found")} ${got.length}`)}
  else setStatus(id,t("notFound"));
  if(addRes===id)drawResult();
 }catch(e){setStatus(id,errMsg(e))}finally{busy.delete(id);bobDone("t"+id);if(cur===id)drawBook()}
 if(newIsbn)describe(id,loud);else autoPhd(id)}
async function runQueue(loud){if(!navigator.onLine)return;const L=[...books.values()].filter(b=>b.isbn&&!b.title);if(loud&&L.length)toast(t("searching"));for(const b of L)await describe(b.id)}
window.addEventListener("online",()=>{renderStats();runQueue();setTimeout(phdBackground,5000)});window.addEventListener("offline",renderStats);

/* ---------- Dodawanie ---------- */
let addMode="lib",addPanel="home",addRes=null,photoFor=null,photoFrom="";const shots={cover:null,title:null,back:null};
const clearShots=()=>{draftIsbn="";shots.cover=shots.title=shots.back=null};
function dropDraft(tell){for(const b of drafts.values())if(tell&&b.title)toast(`${t("notAdded")}: ${bTitle(b)}`);drafts.clear()}
function openAdd(mode){dropDraft();clearShots();photoFor=null;addMode=mode||(shelfMode==="wish"?"wish":"lib");addPanel="home";addRes=null;drawAdd();openSheet("addSheet");$("#fab").classList.add("open");hap()}
$("#fab").onclick=()=>{if($("#addSheet").classList.contains("on"))closeSheet("addSheet");else openAdd()};
function openPhotos(id,from){dropDraft();photoFor=id;photoFrom=from;addPanel="photos";clearShots();drawAdd();if(!$("#addSheet").classList.contains("on"))openSheet("addSheet");hap()}
function drawAdd(){const el=$("#addIn");
 const modeSeg=`<div class="seg" id="addSeg"><button data-am="lib" class="${addMode==="lib"?"on":""}">${ico("book")}${esc(t("modeLib"))}</button><button data-am="wish" class="${addMode==="wish"?"on":""}">${ico("cart")}${esc(t("modeWish"))}</button><i class="seg-ind"></i></div>`;
 if(addPanel==="home")el.innerHTML=`<div class="panel"><h3>${esc(t("addH"))}</h3><p class="lead">${esc(t("addLead"))}</p>${modeSeg}<div class="tiles stagger">
  <button class="tile" data-go="scan"><span class="ti c1">${ico("scan")}</span><span><b>${esc(t("t_scan"))}</b><small>${esc(t("t_scanS"))}</small></span></button>
  <button class="tile" data-go="photos"><span class="ti c2">${ico("camera")}</span><span><b>${esc(t("t_photo"))}</b><small>${esc(t("t_photoS"))}</small></span></button>
  <button class="tile" data-go="manual"><span class="ti c3">${ico("pen")}</span><span><b>${esc(t("t_manual"))}</b><small>${esc(t("t_manualS"))}</small></span></button></div></div>`;
 if(addPanel==="photos")el.innerHTML=`<div class="panel"><h3>${esc(t("photosH"))}</h3><p class="lead">${photoFor&&books.get(photoFor)?esc(t("photosFor"))+" <b>"+esc(bTitle(books.get(photoFor)))+"</b>":esc(t("photosLead"))}</p><div class="shots">${["cover","title","back"].map((k,i)=>`<label class="shot ${shots[k]?"has":""}" data-k="${k}">${shots[k]?`<img src="${shots[k]}" alt="">`:""}<span class="n">${i+1}</span>${ico("camera")}<span>${esc(t("sh_"+k))}</span><input type="file" accept="image/*" capture="environment" hidden></label>`).join("")}</div>
  <button class="btn primary big" id="readBtn" ${Object.values(shots).some(Boolean)?"":"disabled"}>${ico("sparkle")}${esc(t(photoFor?"readFill":"readAdd"))}</button>
  <div class="btnrow2" style="margin-top:10px"><button class="btn ghost" data-go="${photoFor?"pback":"home"}">${ico("back")}${esc(t("back"))}</button><label class="btn ghost">${ico("image")}${esc(t("gallery"))}<input id="galIn" type="file" accept="image/*" multiple hidden></label></div></div>`;
 if(addPanel==="manual")el.innerHTML=`<div class="panel"><h3>${esc(t("manualH"))}</h3><p class="lead">${esc(addMode==="wish"?t("modeWish"):t("modeLib"))}</p>
  <label class="f">${esc(t("f_title"))}</label><input class="inp" id="mTitle"><label class="f">${esc(t("f_authors"))}</label><input class="inp" id="mAuth">
  <label class="f">ISBN · ${esc(t("isbnOr"))}</label><input class="inp" id="mIsbn" inputmode="numeric" placeholder="978…">
  <div class="btnrow2" style="margin-top:16px"><button class="btn ghost" data-go="home">${ico("back")}${esc(t("back"))}</button><button class="btn" id="mBtn">${ico("plus")}${esc(t("add"))}</button></div></div>`;
 if(addPanel==="result")drawResult();
 if(addPanel==="busy")el.innerHTML=`<div class="panel" style="text-align:center;padding:30px 0"><i class="spin" style="width:36px;height:36px;margin:0 auto 14px;display:block;border-width:3px"></i><p class="lead">${esc(t("reading"))}</p></div>`;
 wireAdd();
}
function resultInfo(b){const st=bstat[b.id];return `${coverHtml(b)}<div><b>${esc(bTitle(b))}</b><small>${esc(who(b))}</small><small>${esc(edTxt(b))}</small>${b.draft&&b.isbn&&b.title?`<small>ISBN ${esc(b.isbn)}</small>`:""}${st?.msg?`<span class="result-st">${st.busy?'<i class="spin"></i>':ico("check")}${esc(st.msg)}</span>`:""}</div>`}
let draftVia="scan";
function showDraft(b,via){if(!$("#addSheet").classList.contains("on")){toast(b.title?`${t("notAdded")}: ${bTitle(b)}`:t("notAdded"));return false}
 b.draft=true;drafts.clear();drafts.set(b.id,b);draftVia=via;addRes=b.id;addPanel="result";drawAdd();return true}
function drawDraft(b){const wait=!b.title&&navigator.onLine&&bstat[b.id]?.msg!==t("notFound")&&!(bstat[b.id]&&!bstat[b.id].busy);
 const info=()=>resultInfo(b);
 const box=$("#resBox");if(box&&box.dataset.id===b.id&&box.dataset.draft){box.innerHTML=info();$("#dAdd").disabled=$("#dNext").disabled=wait;$("#dQ").textContent=t(wait?"drWait":"drQ");return}
 $("#addIn").innerHTML=`<div class="panel"><h3 id="dQ">${esc(t(wait?"drWait":"drQ"))}</h3><p class="lead">${esc(t("drLead"))}</p>
  <div class="result" id="resBox" data-draft="1" data-id="${esc(b.id)}">${info()}</div>
  <button class="btn primary big" id="dAdd" ${wait?"disabled":""}>${ico("plus")}${esc(t(b.wish?"drAddW":"drAdd"))}</button>
  <button class="btn big" id="dNext" style="margin-top:10px" ${wait?"disabled":""}>${esc(t("drNext"))}</button>
  <button class="btn ghost big" id="dWrong" style="margin-top:10px">${ico("camera")}${esc(t("drWrong"))}</button>
  <button class="btn ghost big" id="dNo" style="margin-top:10px">${esc(t("nfNo"))}</button></div>`;
 $("#dAdd").onclick=()=>saveDraft(b,false);$("#dNext").onclick=()=>saveDraft(b,true);$("#dNo").onclick=()=>{hap();closeSheet("addSheet")};
 $("#dWrong").onclick=()=>{hap();const is=b.isbn||"";dropDraft();clearShots();photoFor=null;addRes=null;draftIsbn=is;addPanel="photos";drawAdd()}}
let saving=false;
async function saveDraft(b,next){if(saving||!drafts.has(b.id))return;saving=true;
 try{if((!b.simOk||(b.wish&&!b.owOk&&ownedFor(b).length))&&b.title&&!await confirmSimilar(b)){delete b.owOk;return}if(!drafts.has(b.id))return;
  drafts.delete(b.id);delete b.draft;delete b.simOk;delete b.owOk;b.created=new Date().toISOString();await dbPut(b);hap("ok");autoPhd(b.id);if(!b.wish)await offWish(b);
  addRes=null;if(next){clearShots();addPanel=draftVia==="scan"?"home":draftVia;drawAdd();toast(`${t("drDone")}: ${bTitle(b)}`);if(draftVia==="scan")setTimeout(scan,250)}
  else{closeSheet("addSheet");toast(`${t("drDone")}: ${bTitle(b)}`,t("open"),()=>openBook(b.id))}}
 finally{saving=false}}
function drawResult(){if(addPanel!=="result")return;const b=getB(addRes);if(!b)return;if(b.draft){drawDraft(b);return}
 // przy odświeżeniu zmieniamy tylko kartę książki, przyciski zostają (żeby dotyk nie przepadał)
 const box=$("#resBox");if(box&&box.dataset.id===b.id){box.innerHTML=resultInfo(b);return}
 $("#addIn").innerHTML=`<div class="panel"><h3>${esc(t("resFound"))}</h3><p class="lead">${esc(b.wish?t("modeWish"):t("modeLib"))}</p>
  <div class="result" id="resBox" data-id="${esc(b.id)}">${resultInfo(b)}</div>
  <button class="btn ghost big" id="rPhotos" style="margin-top:-2px">${ico("camera")}${esc(t("addPhotosThis"))}</button>
  <p class="lead small">${esc(t("addNext"))}</p>
  <div class="next3"><button data-nx="scan"><span class="ti c1">${ico("scan")}</span>${esc(t("nx_scan"))}</button><button data-nx="photos"><span class="ti c2">${ico("camera")}</span>${esc(t("nx_photo"))}</button><button data-nx="manual"><span class="ti c3">${ico("pen")}</span>${esc(t("nx_manual"))}</button></div>
  <button class="btn ghost big" id="rUndo" style="margin-top:12px">${esc(t("rUndo"))}</button>
  <div class="btnrow2" style="margin-top:12px"><button class="btn ghost" id="rOpen">${esc(t("open"))}</button><button class="btn" id="rDone">${ico("check")}${esc(t("done"))}</button></div></div>`;
 $("#rOpen").onclick=()=>{closeSheet("addSheet");openBook(b.id)};$("#rDone").onclick=()=>closeSheet("addSheet");$("#rUndo").onclick=async()=>{const x=books.get(b.id);if(x)await dbDel(b.id);addRes=null;addPanel="home";drawAdd();if(x)toast(t("deleted"),t("undo"),()=>dbPut(x))};$("#rPhotos").onclick=()=>openPhotos(b.id,"result");
 $$("#addIn [data-nx]").forEach(x=>x.onclick=()=>{hap();const g=x.dataset.nx;if(g==="scan"){scan();return}dropDraft();clearShots();addRes=null;addPanel=g;drawAdd();if(g==="manual")setTimeout(()=>$("#mTitle")?.focus(),250)})}
function wireAdd(){
 $$("#addIn [data-am]").forEach(b=>b.onclick=()=>{addMode=b.dataset.am;$$("#addIn [data-am]").forEach(x=>x.classList.toggle("on",x===b));moveInd($("#addSeg"));hap()});
 const seg=$("#addSeg");if(seg)requestAnimationFrame(()=>moveInd(seg));
 $$("#addIn [data-go]").forEach(b=>b.onclick=()=>{const g=b.dataset.go;hap();if(g==="scan"){scan();return}if(g==="pback"){const id=photoFor;photoFor=null;if(photoFrom==="book"){closeSheet("addSheet");return}addRes=id;addPanel="result";drawAdd();return}if(g==="home"){photoFor=null;clearShots();dropDraft()}addPanel=g;drawAdd();if(g==="manual")setTimeout(()=>$("#mTitle")?.focus(),250)});
 $$("#addIn .shot input").forEach(inp=>inp.onchange=async()=>{const f=inp.files[0];inp.value="";if(!f)return;shots[inp.closest(".shot").dataset.k]=await fileToData(f,1600);drawAdd()});
 const gi=$("#galIn");if(gi)gi.onchange=async()=>{const fs=[...gi.files].slice(0,3);gi.value="";const ks=["cover","title","back"].filter(k=>!shots[k]);for(const f of fs){const k=ks.shift();if(!k)break;shots[k]=await fileToData(f,1600)}drawAdd()};
 const rb=$("#readBtn");if(rb)rb.onclick=readShots;
 const mb=$("#mBtn");if(mb)mb.onclick=addManual;
}
let pendingVol="";
async function checkDup(isbn,vol,r){pendingVol="";const same=[...books.values()].filter(b=>b.isbn&&to13(b.isbn)===isbn&&!(r&&(diffSer(b,r)||otherBook(b,r))));vol=normVol(vol);
 if(vol&&same.length&&same.every(b=>volOf(b)&&volOf(b)!==vol))return false;
 const d=same.find(b=>!vol||!volOf(b)||volOf(b)===vol);if(!d)return false;hap("warn");
 if(d.wish&&addMode==="lib"){if(!await dialog({icon:"cart",title:t("onWishH"),text:t("mvLibQ"),book:d,buttons:[{label:t("mvLibY"),value:1},{label:t("cancel"),value:null,cls:"ghost"}]}))return true;d.wish=false;d.created=new Date().toISOString();await dbPut(d);toast(t("movedLib"));addRes=d.id;addPanel="result";drawAdd();return true}
 const v=await dialog({icon:"alert",title:d.wish?t("onWishH"):t("haveItH"),book:d,buttons:[{label:t("showIt"),value:"show"},{label:t("otherVol"),value:"vol",cls:"ghost"},{label:t("ok"),value:"ok",cls:"ghost"}]});
 if(v==="show"){closeSheet("addSheet");openBook(d.id)}
 if(v==="vol"){const a=await askText(t("whichVol"),t("whichVolP"),"",true,volOf(d)?"":t("whichVolOld"),"");if(a&&a[0]){pendingVol=normVol(a[0]);if(a[1]){d.volume=normVol(a[1]);await dbPut(d)}return false}}
 return true}
async function confirmSimilar(b,read){const own=b.wish?ownedFor(b):[];const sm=own.concat(similar(b).filter(x=>(b.wish||!x.wish)&&!own.includes(x))).sort((x,y)=>!!x.wish-!!y.wish);if(!sm.length)return true;if(b.wish)b.owOk=true;hap("warn");
 if(b.wish){const v=await dialog({icon:"alert",title:t(sm[0].wish?"onWishH":"owHave"),text:t(sm[0].wish?"otherEdP":"owWarn"),book:sm[0],buttons:[{label:t("owNo"),value:null},{label:t("addAnyway"),value:"add",cls:"ghost"},{label:t("showIt"),value:"show",cls:"ghost"}]});if(v==="show"){closeSheet("addSheet");openBook(sm[0].id)}return v==="add"}
 const v=await dialog({icon:"alert",title:t("otherEdH"),text:(read?`${t("readAs")}: ${[bTitle(b),who(b),b.series].filter(Boolean).join(", ")}. ${t("readCmp")} `:"")+t("otherEdP"),book:sm[0],buttons:[{label:t("otherVolAdd"),value:"vol"},{label:t("addAnyway"),value:"add"},{label:t("showIt"),value:"show",cls:"ghost"},{label:t("cancel"),value:null,cls:"ghost"}]});
 if(v==="show"){closeSheet("addSheet");openBook(sm[0].id)}
 if(v==="vol"){const a=await askText(t("whichVol"),t("whichVolP"),b.volume||"",true,volOf(sm[0])?"":t("whichVolOld"),"");if(!a||!a[0])return false;b.volume=normVol(a[0]);if(a[1]){sm[0].volume=normVol(a[1]);await dbPut(sm[0])}return true}
 return v==="add"}
async function addIsbn(raw){
 const s=to13(raw);if(!validIsbn(s)){toast(t("badIsbn"));hap("warn");return}
 if(await checkDup(s))return;
 const b={id:uid(),isbn:s,volume:pendingVol,title:"",status:"todo",wish:addMode==="wish",language:/^97[89]83/.test(s)?"pl":"",created:new Date().toISOString()};
 if(!showDraft(b,"scan"))return;hap();
 await describe(b.id);drawResult();const x=drafts.get(b.id);if(x&&!x.title&&navigator.onLine)await notFoundAsk(x)}
let draftIsbn="";
async function notFoundAsk(b){const mode=b.wish?"wish":"lib",mine=addRes===b.id;
 dropDraft();
 if(mine){addRes=null;addPanel="home";drawAdd()}
 while(addPanel==="busy"||$("#dlg").classList.contains("on"))await new Promise(r=>setTimeout(r,400));
 hap("warn");const v=await dialog({icon:"alert",title:t("nfH"),text:`ISBN ${b.isbn}. ${t("nfP")}`,buttons:[{label:t("nfPhoto"),value:"photos"},{label:t("nfMan"),value:"manual"},{label:t("nfNum"),value:"num",cls:"ghost"},{label:t("nfNo"),value:null,cls:"ghost"}]});
 if(v==="num"){delete b.draft;b.status="todo";await dbPut(b);toast(t("nfSaved"));return}
 if(!v)return;
 if(!$("#addSheet").classList.contains("on"))openAdd(mode);
 addMode=mode;clearShots();photoFor=null;addRes=null;draftIsbn=b.isbn;addPanel=v;drawAdd();if(v==="manual"){$("#mIsbn").value=b.isbn;setTimeout(()=>$("#mTitle")?.focus(),250)}}
async function scanModule(S){const a=await S.isGoogleBarcodeScannerModuleAvailable();
  if(!a.available){toast(t("module"));await new Promise(async res=>{const h=await S.addListener("googleBarcodeScannerModuleInstallProgress",ev=>{if(ev.state===4||ev.progress===100){h.remove();res()}});await S.installGoogleBarcodeScannerModule();setTimeout(res,60000)})}}
let scanning=false;
async function scan(){if(scanning)return;scanning=true;try{await scanOnce()}finally{scanning=false}}
async function scanOnce(){
 const S=P.BarcodeScanner;if(!S){const v=await askText(t("f_isbn"),"","",true);if(v&&v[0])addIsbn(v[0]);return}
 try{await scanModule(S);
  const r=await S.scan({formats:["EAN_13","UPC_A"]});const codes=(r.barcodes||[]).map(x=>String(x.rawValue||x.displayValue||"").replace(/\D/g,"")).filter(Boolean);
  if(!codes.length)return;const code=codes.find(c=>/^97[89]\d{10}$/.test(c));
  if(code){await addIsbn(code);return}
  hap("warn");const v=await dialog({icon:"scan",title:t("notIsbnH"),text:t("notIsbnP").replace("{c}",codes[0]),buttons:[{label:t("scanAgain"),value:"scan"},{label:t("typeIsbn"),value:"type",cls:"ghost"},{label:t("cancel"),value:null,cls:"ghost"}]});
  if(v==="scan")setTimeout(scan,250);else if(v==="type"){const w=await askText(t("f_isbn"),"","",true);if(w&&w[0])addIsbn(w[0])}}
 catch(e){if(!/cancel/i.test(errMsg(e)))toast(errMsg(e))}}
async function addManual(){const ti=$("#mTitle").value.trim(),is=cleanIsbn($("#mIsbn").value);
 if(!ti&&is){await addIsbn(is);return}if(!ti)return;
 const b={id:uid(),title:ti,authors:list($("#mAuth").value),isbn:validIsbn(to13(is))?to13(is):"",status:"check",wish:addMode==="wish",created:new Date().toISOString()};
 if(b.isbn&&await checkDup(b.isbn,volOf(b)))return;if(pendingVol)b.volume=pendingVol;
 if(!await confirmSimilar(b))return;
 b.simOk=true;if(showDraft(b,"manual"))describe(b.id)}
const PHOTO_PROMPT=`To zdjęcia jednej książki (okładka, strona tytułowa, metryczka lub tył okładki). Odczytaj opis bibliograficzny tego wydania tak, jak jest wydrukowany. Tytuł i nazwiska w oryginalnym języku i piśmie; jeśli pismo nie jest łacińskie, dodaj title_tr z transliteracją tytułu, polskim tłumaczeniem tytułu i łacińską pisownią nazwisk, oddzielonymi średnikami. Nazwiska w kolejności Imię Nazwisko. ISBN tylko cyfry. Rok wydania z metryczki. Liczba stron tylko jeśli jest podana. Tematy podaj po polsku, kraje, których książka dotyczy, jako kody ISO 3166-1 alfa-2. Tytuł to tytuł tej konkretnej książki, nigdy nazwa serii wydawniczej. Nazwę serii razem z numerem w serii (np. „Biblioteka Podróżnicza 19”) wpisz w polu series, także gdy widać ją tylko na okładce lub grzbiecie. W polu volume podaj cyfrą arabską numer tomu tylko wtedy, gdy samo dzieło ma kilka tomów; numeru w serii tam nie wpisuj i nie dopisuj tomu do tytułu. Jeśli książka jest przedrukiem, reprintem lub faksymile starszego wydania (np. widać reprodukcję dawnej strony tytułowej, dopisek „original title-page”, „first published” albo wydawca specjalizuje się w reprintach), w polach publisher, place, year i edition opisz obecne wydanie, a w polu reprint_of podaj wydanie pierwotne w postaci „miejsce, wydawca, rok”, np. „London, W. Bulmer and Co., 1800”. Dla zwykłych wydań i przekładów zostaw reprint_of puste. Jeśli książka jest przekładem, w polu title_orig podaj tytuł oryginału w języku oryginału, bez podtytułu, np. dla „Wielka Gra” Hopkirka „The Great Game”. Jeśli nie jest przekładem albo nie masz pewności, zostaw title_orig puste. Pola, których nie widać, zostaw puste. Odpowiedz wyłącznie JSON: {"title":"","title_tr":"","volume":"","subtitle":"","authors":[],"editors":[],"translators":[],"publisher":"","place":"","year":"","edition":"","reprint_of":"","title_orig":"","series":"","isbn":"","pages_total":"","language":"pl|en|ru|ar|fa|de|fr|uk|ka|hy|tr|inne","tags":[],"countries":[]}`;
async function readImages(datas){bobBusy("img",t("bobPhoto"));try{return await readImages0(datas)}finally{bobDone("img")}}
async function readImages0(datas){
 const content=datas.map(d=>({type:"image",source:{type:"base64",media_type:"image/jpeg",data:d.split(",")[1]}}));content.push({type:"text",text:PHOTO_PROMPT});
 const r=await claude({messages:[{role:"user",content}],max_tokens:1500});
 const txt=r.content.filter(c=>c.type==="text").map(c=>c.text).join("");const m=txt.match(/\{[\s\S]*\}/);if(!m)throw new Error(t("notFound"));return JSON.parse(m[0])}
function mergeInto(x,r,over){const auto=over?list(x.autofilled):[];const got=[];if(r.volume)r.volume=normVol(r.volume);for(const k of ["title","title_tr","volume","subtitle","authors","editors","translators","publisher","place","year","edition","reprint_of","title_orig","series","pages_total","tags","countries"]){const have=x[k];if(have&&(!Array.isArray(have)||have.length)&&!(auto.includes(k)&&["title","volume","subtitle","authors","editors","translators","publisher","place","year","edition","reprint_of","title_orig","series","pages_total"].includes(k)))continue;let v=r[k];
  if(Array.isArray(v)||ARR.includes(k)){v=list(v);if(k==="countries")v=v.map(c=>c.toUpperCase());if(!v.length)continue}else{v=String(v??"").trim();if(!v)continue}x[k]=v;got.push(k)}
 if(!x.isbn&&r.isbn&&validIsbn(to13(r.isbn))){x.isbn=to13(r.isbn);got.push("isbn")}
 if(!x.language&&LANGS[r.language]){x.language=r.language;got.push("language")}return got}
async function readShots(){
 if(!localStorage.getItem("lib_key")){toast(t("noKey"));return}if(!navigator.onLine){toast(t("offlineQ"));return}
 const sh={...shots},di=draftIsbn;addPanel="busy";drawAdd();
 if(photoFor&&books.get(photoFor)){const id=photoFor;try{const r=await readImages(["cover","title","back"].map(k=>sh[k]).filter(Boolean));const x=books.get(id);
   const hadIsbn=!!x.isbn;const got=mergeInto(x,r,true);if(sh.cover){await takeCover(x,await shrink(sh.cover,900));got.push("cover")}
   x.autofilled=got;x.status=isDone(x)?"ok":"check";await dbPut(x);hap("ok");shots.cover=shots.title=shots.back=null;setStatus(id,`${t("found")} ${got.length}`);photoFor=null;
   if(photoFrom==="book"){closeSheet("addSheet");toast(`${t("found")} ${got.length}`);if(cur===id){bookTab="info";drawBook()}}else{addRes=id;addPanel="result";drawAdd()}
   describe(id)}
  catch(e){toast(errMsg(e));addPanel="photos";drawAdd()}return}
 try{const r=await readImages(["cover","title","back"].map(k=>sh[k]).filter(Boolean));
  if(r.isbn&&validIsbn(to13(r.isbn))&&await checkDup(to13(r.isbn),r.volume,r)){clearShots();if(addPanel==="busy"){addPanel="photos";drawAdd()}return}
  const b={id:uid(),title:"",status:"todo",wish:addMode==="wish",created:new Date().toISOString()};const got=mergeInto(b,r);if(!b.isbn&&di)b.isbn=di;if(pendingVol&&!b.volume)b.volume=pendingVol;
  if(!await confirmSimilar(b,true)){clearShots();addPanel="photos";drawAdd();return}
  if(sh.cover)await takeCover(b,await shrink(sh.cover,900));
  b.autofilled=got;b.status=isDone(b)?"ok":"check";b.simOk=true;clearShots();setStatus(b.id,`${t("found")} ${got.length}`);
  if(!showDraft(b,"photos"))return;hap("ok");describe(b.id)}
 catch(e){toast(errMsg(e));addPanel="photos";drawAdd()}}
async function readPage(img,b){bobBusy("pg",t("bobPage"));try{return await readPage0(img,b)}finally{bobDone("pg")}}
async function readPage0(img,b){
 const prompt=`To zdjęcie strony z książki „${b.title||""}”${list(b.authors).length?" ("+list(b.authors).join(", ")+")":""}. Przepisz dokładnie cały tekst główny strony w oryginalnym języku i piśmie, zachowując akapity. Pomiń żywą paginę i nagłówki. Przypisy dolne przepisz na końcu po linii „Przypisy:”. Osobno wypisz dosłownie fragmenty, które czytelnik zaznaczył na stronie (podkreślenie, zakreślacz, nawias lub kreska na marginesie, palec wskazujący fragment); jeśli niczego nie zaznaczono, zostaw quotes puste. Podaj numer strony, jeśli jest widoczny. Odpowiedz wyłącznie JSON: {"page":"","quotes":[""],"text":""}`;
 const r=await claude({messages:[{role:"user",content:[{type:"image",source:{type:"base64",media_type:"image/jpeg",data:img.split(",")[1]}},{type:"text",text:prompt}]}],max_tokens:6000});
 const txt=r.content.filter(c=>c.type==="text").map(c=>c.text).join("");const m=txt.match(/\{[\s\S]*\}/);if(!m)return{text:txt,quotes:[]};
 try{return JSON.parse(m[0])}catch(e){return{text:txt,quotes:[]}}}

/* ---------- Cytaty ---------- */
function renderQuotes(){const box=$("#qlist");const q=($("#qq").value||"").trim().toLowerCase();
 const items=[];for(const x of pages.values()){const b=books.get(x.bookId);if(!b)continue;list(x.quotes).forEach((qt,i)=>items.push({x,b,qt,i}))}
 let arr=items;if(q)arr=items.filter(it=>matchScore(q,[it.qt,it.x.note,bookHay(it.b)].join(" "))===1);
 arr.sort((a,c)=>(c.x.created||"").localeCompare(a.x.created||""));
 $("#qstats").textContent=`${items.length} ${t("nQuotes")} · ${pages.size} ${t("nPages")}`;
 if(!arr.length){box.innerHTML=`<div class="empty"><div class="em-ill"><img src="img/art.jpg" alt=""></div><h3>${esc(t(q?"emptyFindH":"emptyQH"))}</h3><p>${esc(t(q?"emptyFindP":"emptyQP"))}</p></div>`;return}
 box.innerHTML=arr.map(it=>`<div class="qcard"><blockquote>${esc(it.qt)}</blockquote><div class="src"><b>${esc(who(it.b))}</b>, ${esc(bTitle(it.b))}, s. ${esc(it.x.page||"?")}${it.x.note?" · "+esc(it.x.note):""}</div>
  <div class="qa"><button data-qc="${esc(it.x.id)}" data-i="${it.i}">${ico("copy")}${esc(t("copyQ"))}</button><button data-qb="${esc(it.b.id)}">${ico("book")}${esc(t("openBook"))}</button></div></div>`).join("");
 box.querySelectorAll("[data-qc]").forEach(btn=>btn.onclick=()=>{const x=pages.get(btn.dataset.qc),b=books.get(x.bookId);copyTxt(`„${list(x.quotes)[+btn.dataset.i]}”\n${cite(b,x.page)}`)});
 box.querySelectorAll("[data-qb]").forEach(btn=>btn.onclick=()=>openBook(btn.dataset.qb,"quotes"))}
$("#qq").addEventListener("input",renderQuotes);

/* ---------- Boblio ---------- */
const MODEL="claude-sonnet-5-5";
async function claude(body){
 const key=localStorage.getItem("lib_key");if(!key)throw new Error(t("noKey"));
 return await http("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"x-api-key":key,"anthropic-version":"2023-06-01","content-type":"application/json","anthropic-dangerous-direct-browser-access":"true"},data:Object.assign({model:MODEL,max_tokens:2000},body)})}
const brief=b=>({do_kupienia:!!b.wish,przepisane_strony:pagesOf(b.id).length,id:b.id,isbn:b.isbn||"",tytul:b.title||"",podtytul:b.subtitle||"",autorzy:list(b.authors).join(", "),redaktorzy:list(b.editors).join(", "),wydawca:b.publisher||"",miejsce:b.place||"",rok:b.year||"",przedruk_wydania:b.reprint_of||"",tytul_oryginalu:b.title_orig||"",strony:b.pages_total||"",jezyk:LANGS[b.language]||"",tematy:list(b.tags).join(", "),kraje:list(b.countries).join(", "),polka:[b.room,b.rack&&"regał "+b.rack,b.shelf&&"półka "+b.shelf].filter(Boolean).join(", "),status:b.status||"todo",notatki:b.notes||"",doktorat:b.phd?{przydatnosc:PHD_REL[b.phd.rel]||"",rozdzialy:list(b.phd.ch).join(", "),hipotezy:list(b.phd.h).join(", "),ustroje:list(b.phd.reg).join(", "),przypadki:list(b.phd.cases).join(", "),co_wziac:b.phd.note||""}:"",przypis:cite(b)});
function findBooks(q){const all=[...books.values()];if(!String(q).trim())return all.slice(0,40).map(brief);
 return all.map(b=>[matchScore(q,bookHay(b)+" "+JSON.stringify(brief(b))),b]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,20).map(x=>brief(x[1]))}
function findPages(q,bid){const w=String(q).toLowerCase().split(/\s+/).filter(x=>x.length>2);const arr=[...pages.values()].filter(x=>books.has(x.bookId)&&(!bid||x.bookId===bid));
 const scored=arr.map(x=>{const h=[x.text,list(x.quotes).join(" "),x.note].join(" ").toLowerCase();return[w.length?w.filter(y=>h.includes(y)).length:1,x]}).filter(z=>z[0]).sort((a,b)=>b[0]-a[0]).slice(0,10);
 return scored.map(([s,x])=>{const b=books.get(x.bookId);const tx=x.text||"";const i=w.map(y=>tx.toLowerCase().indexOf(y)).filter(n=>n>=0).sort((a,b)=>a-b)[0];
  return{ksiazka:bTitle(b),ksiazka_id:b.id,strona:x.page||"",notatka:x.note||"",zaznaczone_cytaty:list(x.quotes),fragment:i>=0?tx.slice(Math.max(0,i-500),i+900):tx.slice(0,1200),przypis:cite(b,x.page)}})}
const TOOLS=[
 {name:"szukaj_ksiazek",description:"Przeszukuje katalog domowej biblioteki po słowach z tytułu, autora, tematu, kraju, notatek lub po ISBN. Puste zapytanie zwraca przegląd katalogu.",input_schema:{type:"object",properties:{zapytanie:{type:"string"}},required:["zapytanie"]}},
 {name:"szukaj_w_stronach",description:"Przeszukuje przepisane strony i zaznaczone cytaty ze wszystkich książek (lub jednej, gdy podasz ksiazka_id). Zwraca fragmenty z numerem strony i gotowym przypisem. Używaj do pytań o treść, cytaty, argumenty, fakty z książek.",input_schema:{type:"object",properties:{zapytanie:{type:"string"},ksiazka_id:{type:"string"}},required:["zapytanie"]}},
 {name:"uzupelnij_opis",description:"Wyszukuje w katalogach bibliotecznych i zapisuje brakujące dane książki (tytuł, autor, wydawca, rok, strony, okładka). Podaj id z szukaj_ksiazek albo ISBN. Puste = wszystkie książki bez tytułu.",input_schema:{type:"object",properties:{ksiazka:{type:"string"}}}},
 {name:"popraw_opis",description:"Zapisuje poprawki podane przez użytkownika w opisie jednej książki. Pole doktorat to obiekt {rel: p podstawowa | w pomocnicza | t tło | n nieprzydatna, ch: rozdziały I do VII, h: hipotezy H1 do H6, reg: carski | radziecki | 1991-1993 | putinowski, cases: przypadki, note: co wziąć}, używaj go, gdy Maciej sam mówi, jak ocenić książkę. Pozostałe pola: title, subtitle, volume (numer tomu), authors, editors, translators, publisher, place, year, edition, reprint_of (wydanie pierwotne, gdy to przedruk: miejsce, wydawca, rok), title_orig (tytuł oryginału, gdy to przekład), series, pages_total, language (kod), tags, countries (kody ISO), room, rack, shelf, notes. Tylko na wyraźną prośbę.",input_schema:{type:"object",properties:{id:{type:"string"},pola:{type:"object"}},required:["id","pola"]}},
 {name:"ocen_dla_doktoratu",description:"Ocenia przydatność książki dla doktoratu (przydatność, rozdziały, hipotezy, ustroje, przypadki, co wziąć) i zapisuje ją w polu doktorat. Podaj id z szukaj_ksiazek. Puste = wszystkie książki bez oceny (do 15 naraz).",input_schema:{type:"object",properties:{ksiazka:{type:"string"}}}},
 {type:"web_search_20250305",name:"web_search",max_uses:5}];
async function runTool(name,inp){
 if(name==="szukaj_w_stronach")return findPages(inp.zapytanie||"",inp.ksiazka_id||"");
 if(name==="szukaj_ksiazek")return findBooks(inp.zapytanie||"");
 if(name==="uzupelnij_opis"){const q=String(inp.ksiazka||"").trim(),d=cleanIsbn(q);let L=!q?[...books.values()].filter(b=>b.isbn&&!b.title):[...books.values()].filter(b=>b.id===q||(d.length>=10&&to13(b.isbn)===to13(d)));
  if(q&&!L.length)L=findBooks(q).slice(0,3).map(x=>books.get(x.id));if(!L.length)return{wynik:"Nie ma takiej książki w katalogu."};
  const out=[];for(const b of L.slice(0,10)){await describe(b.id);out.push({id:b.id,wynik:bstat[b.id]?.msg,opis:brief(books.get(b.id))})}return out}
 if(name==="ocen_dla_doktoratu"){const q=String(inp.ksiazka||"").trim();let L=q?[books.get(q)].filter(Boolean):[...books.values()].filter(b=>b.title&&!b.phd).slice(0,15);
  if(q&&!L.length)L=findBooks(q).slice(0,1).map(x=>books.get(x.id));if(!L.length)return{wynik:q?"Nie ma takiej książki w katalogu.":"Wszystkie książki mają już ocenę."};
  const out=[];for(const b of L){delete phdErr[b.id];await assessPhd(b.id);const x=books.get(b.id);out.push({id:b.id,ksiazka:bTitle(x),doktorat:x.phd||null,blad:phdErr[b.id]||undefined})}return out}
 if(name==="popraw_opis"){const b=books.get(inp.id);if(!b)return{blad:"Nieznane id. Użyj szukaj_ksiazek."};const OK=FIELDS.concat(["language"]);const zm=[];
  const dk=(inp.pola||{}).doktorat;if(dk&&typeof dk==="object"){const rw=String(dk.rel||"").toLowerCase();const rel=/^pom|^w/.test(rw)?"w":/^pod|^p/.test(rw)?"p":/^t/.test(rw)?"t":/^n/.test(rw)?"n":(b.phd&&b.phd.rel)||"t";
   b.phd={rel,ch:list(dk.ch).map(c=>String(c).toUpperCase().trim()).filter(c=>PHD_CH[c]),h:list(dk.h).map(h=>String(h).toUpperCase().replace(/\s/g,"")).filter(h=>PHD_H[h]),reg:list(dk.reg).map(x=>x.toLowerCase()).filter(x=>PHD_REG.includes(x)),cases:list(dk.cases),note:String(dk.note||"").trim(),sure:true,by:"ty",at:new Date().toISOString()};zm.push("doktorat")}
  for(const [k,v] of Object.entries(inp.pola||{})){if(!OK.includes(k)||k==="isbn")continue;b[k]=ARR.includes(k)?list(v).map(s=>k==="countries"?s.toUpperCase():s):String(v??"").trim();zm.push(k)}
  if(isDone(b)&&b.status!=="ok")b.status="ok";await dbPut(b);return{zapisano:zm,ksiazka:bTitle(b)}}
 return{blad:"nieznane narzędzie"}}
let turns=[],speakOn=localStorage.getItem("lib_spk")==="1";
const LGN={pl:"polskim",en:"angielskim",ru:"rosyjskim"},SPL={pl:"pl-PL",en:"en-US",ru:"ru-RU"};
function bub(txt,who){const d=document.createElement("div");d.className="bub "+who;d.textContent=txt;
 if(who==="ai"){const w=document.createElement("div");w.className="aiw";const a=document.createElement("i");a.className="av";w.append(a,d);$("#log").append(w);requestAnimationFrame(()=>w.scrollIntoView({block:"end",behavior:"smooth"}))}
 else{$("#log").append(d);requestAnimationFrame(()=>d.scrollIntoView({block:"end",behavior:"smooth"}))}return d}
function sys(){return `Nazywasz się Boblio. Jesteś osobistym bibliotekarzem prywatnej biblioteki naukowej Macieja Dachowskiego (rozprawa doktorska o rosyjskiej polityce etnicznej i ekspansji: Kaukaz Południowy, Asyryjczycy, Ukraina). O księgozbiorze wiesz tylko to, co zwrócą narzędzia; zawsze najpierw użyj szukaj_ksiazek. Treść książek znasz tylko z przepisanych stron: do pytań o treść, argumenty i cytaty zawsze użyj szukaj_w_stronach. Cytuj dosłownie wyłącznie zwrócone fragmenty, w języku oryginału, z przypisem z pola przypis (z numerem strony); przy tekstach nie po polsku możesz dodać własne tłumaczenie, wyraźnie oznaczone. Nie wymyślaj książek, stron ani cytatów. Gdy czegoś nie ma w przepisanych stronach, powiedz to i podpowiedz, którą książkę i jaki fragment sfotografować. Gdy prosi o uzupełnienie opisu, użyj uzupelnij_opis. Poprawki zapisuj przez popraw_opis. Każda książka ma pole doktorat z oceną przydatności dla rozprawy (rozdziały I do VII, hipotezy H1 do H6, ustroje, przypadki, co wziąć). Gdy książka nie ma oceny albo Maciej prosi o ocenę, sam użyj ocen_dla_doktoratu, bez pytania. Gdy Maciej dyktuje własną ocenę, zapisz ją przez popraw_opis w polu doktorat. Pytania w rodzaju „co mam do rozdziału IV” albo „co wspiera H2” rozwiązuj przez szukaj_ksiazek i pole doktorat. web_search służy do informacji spoza katalogu. Zwracaj się do Macieja na ty, ciepło, ale rzeczowo, jak zaprzyjaźniony bibliotekarz uniwersytecki. Odpowiadaj zwięźle, prozą, wyłącznie w języku ${LGN[LG]}. Książki z do_kupienia=true to lista zakupów, a nie posiadany księgozbiór; nie traktuj ich jako źródeł. W katalogu jest ${books.size} książek i ${pages.size} przepisanych stron.`}
async function ask(q){
 if(!q.trim())return;bub(q,"me");$("#askIn").value="";$("#suggest").hidden=true;hap();
 if(!localStorage.getItem("lib_key")){bub(t("noKey"),"ai");return}
 const out=bub(t("thinking"),"ai");out.classList.add("typing");turns.push({role:"user",content:q});bobBusy("ask",t("bobThink"));
 try{let msgs=turns.slice(-12);if(msgs[0].role!=="user")msgs=msgs.slice(1);
  for(let i=0;i<8;i++){
   const r=await claude({system:sys(),messages:msgs,tools:TOOLS});msgs.push({role:"assistant",content:r.content});
   if(r.stop_reason==="tool_use"){const res=[];for(const c of r.content)if(c.type==="tool_use"){let v;bobBusy("ask",t({szukaj_ksiazek:"bobShelf",szukaj_w_stronach:"bobPages",uzupelnij_opis:"bobCat",ocen_dla_doktoratu:"bobPhd"}[c.name]||"bobThink"));try{v=await runTool(c.name,c.input||{})}catch(e){v={blad:errMsg(e)}}bobBusy("ask",t("bobThink"));res.push({type:"tool_result",tool_use_id:c.id,content:JSON.stringify(v).slice(0,20000)})}msgs.push({role:"user",content:res});continue}
   if(r.stop_reason==="pause_turn")continue;
   const txt=r.content.filter(c=>c.type==="text").map(c=>c.text).join("\n").trim();out.classList.remove("typing");out.textContent=txt||"…";
   turns.push({role:"assistant",content:txt||"…"});out.parentElement.scrollIntoView({block:"end",behavior:"smooth"});
   if(speakOn&&P.TextToSpeech&&txt){P.TextToSpeech.stop().catch(()=>{});P.TextToSpeech.speak({text:txt.slice(0,3500),lang:SPL[LG],rate:1.0}).catch(()=>{})}
   return}
  out.textContent="…"}
 catch(e){out.classList.remove("typing");out.textContent=(e.status===401?"Klucz API jest nieprawidłowy. ":"")+errMsg(e);turns.pop()}
 finally{if(curView!=="v-boblio")bobNews=true;bobDone("ask")}}
$("#send").onclick=()=>ask($("#askIn").value);
$("#askIn").addEventListener("keydown",e=>{if(e.key==="Enter")ask($("#askIn").value)});
function drawSpk(){$("#spk").innerHTML=ico(speakOn?"speaker":"mute");$("#spk").classList.toggle("on",speakOn)}
$("#spk").onclick=()=>{speakOn=!speakOn;localStorage.setItem("lib_spk",speakOn?"1":"0");drawSpk();hap();if(!speakOn&&P.TextToSpeech)P.TextToSpeech.stop().catch(()=>{})};
$("#mic").onclick=async()=>{const R=P.SpeechRecognition;if(!R){toast("Mikrofon działa w aplikacji na telefonie");return}
 try{const p=await R.requestPermissions();if(p&&p.speechRecognition&&p.speechRecognition!=="granted")return;
  $("#mic").classList.add("rec");hap();const r=await R.start({language:SPL[LG],maxResults:1,prompt:t("listen"),partialResults:false,popup:true});
  $("#mic").classList.remove("rec");const s=r&&r.matches&&r.matches[0];if(s)ask(s)}catch(e){$("#mic").classList.remove("rec")}};
function drawSuggest(){$("#suggest").innerHTML=["sug1","sug2","sug3","sug4"].map(k=>`<button>${esc(t(k))}</button>`).join("");$$("#suggest button").forEach(b=>b.onclick=()=>ask(b.textContent))}

/* ---------- Więcej: klucz, język, kopia ---------- */
function drawKey(){$("#keyState").textContent=localStorage.getItem("lib_key")?t("keyOn"):t("keyOff")}
$("#keySave").onclick=()=>{const k=$("#apiKey").value.trim();if(k)localStorage.setItem("lib_key",k);else localStorage.removeItem("lib_key");$("#apiKey").value="";drawKey();hap("ok");toast(t("saved"))};
$$("#langSeg [data-l]").forEach(b=>b.onclick=()=>{LG=b.dataset.l;localStorage.setItem("lib_lang",LG);hap();applyLang();moveInd($("#langSeg"));$("#log").innerHTML="";bub(t("hello"),"ai")});
$("#expBtn").onclick=async()=>{
 const data=JSON.stringify({app:"biblioteka",version:2,exported:new Date().toISOString(),books:[...books.values()].filter(b=>!b.draft),pages:[...pages.values()]});
 const name=`biblioteka_${new Date().toISOString().slice(0,10).replace(/-/g,"")}.json`;
 try{if(P.Filesystem&&P.Share){const w=await P.Filesystem.writeFile({path:name,data,directory:"CACHE",encoding:"utf8"});await P.Share.share({title:name,files:[w.uri]});toast(t("exported"))}
  else{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([data],{type:"application/json"}));a.download=name;a.click()}}catch(e){if(!/cancel/i.test(errMsg(e)))toast(errMsg(e))}};
$("#impIn").onchange=async()=>{const f=$("#impIn").files[0];$("#impIn").value="";if(!f)return;
 try{const j=JSON.parse(await f.text());const arr=Array.isArray(j)?j:(j.books||[]);let n=0;
  for(const raw of arr){if(!raw||!(raw.title||raw.isbn))continue;const b=Object.assign({},raw);b.id=b.id||uid();
   const same=books.get(b.id)||[...books.values()].find(x=>b.isbn&&x.isbn&&to13(x.isbn)===to13(b.isbn)&&volOf(x)===volOf(b));
   if(same){if((same.updated||"")>(b.updated||""))continue;b.id=same.id;if(!b.coverData&&same.coverData){b.coverData=same.coverData;b.coverAR=same.coverAR}if(!b.coverRaw&&same.coverRaw)b.coverRaw=same.coverRaw}
   b.created=b.created||new Date().toISOString();await dbPut(b);n++}
  for(const x of (j.pages||[])){if(!x||!x.bookId||!books.has(x.bookId))continue;const old=pages.get(x.id);if(old&&(old.updated||"")>(x.updated||""))continue;if(old&&!x.image&&old.image)x.image=old.image;await pgPut(x)}
  hap("ok");toast(`${t("imported")} ${n}`)}catch(e){toast(errMsg(e))}};


/* ---------- Automatyczna synchronizacja z prywatnym repozytorium GitHub ---------- */
const SYNC_FILE="biblioteka.json";
const gh=()=>({repo:localStorage.getItem("lib_gh_repo")||"",tok:localStorage.getItem("lib_gh_tok")||""});
let syncT=null,syncing=false,syncAgain=false;
function syncSoon(ms=15000){if(!gh().tok)return;clearTimeout(syncT);syncT=setTimeout(()=>syncNow(),ms)}
function b64utf8(str){const by=new TextEncoder().encode(str);let s="";for(let i=0;i<by.length;i+=0x8000)s+=String.fromCharCode.apply(null,by.subarray(i,i+0x8000));return btoa(s)}
function exportData(){return{app:"biblioteka",version:3,exported:new Date().toISOString(),
 opis:"Katalog domowej biblioteki Macieja Dachowskiego: książki (books), przepisane strony z zaznaczonymi cytatami (pages, pole quotes, page = numer strony), gotowe przypisy (przypis) i ocena przydatności dla doktoratu (phd: rel p podstawowa, w pomocnicza, t tło, n nieprzydatna; ch rozdziały; h hipotezy; reg ustroje; cases przypadki; note co wziąć). Teza, hipotezy i plan w polu doktorat.",
 doktorat:{text:phdText(),updated:localStorage.getItem("lib_phd_upd")||""},
 books:[...books.values()].filter(b=>!b.draft).map(b=>Object.assign({},b,{coverData:undefined,coverRaw:undefined,przypis:b.title?cite(b):undefined})),
 pages:[...pages.values()].map(x=>Object.assign({},x,{image:undefined,przypis:books.has(x.bookId)?cite(books.get(x.bookId),x.page):undefined})),deleted:delMap()}}
async function ghReq(path,opt={}){const {repo,tok}=gh();const headers=Object.assign({"Authorization":"Bearer "+tok,"Accept":"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"},opt.headers||{});
 return await http(`https://api.github.com/repos/${repo}/contents/${path}`,{method:opt.method||"GET",headers,data:opt.data||null,type:opt.type||"json"})}
async function mergeRemote(j){setTimeout(phdBackground,4000);let n=0;if(j.doktorat&&j.doktorat.text&&(j.doktorat.updated||"")>(localStorage.getItem("lib_phd_upd")||"")){if(j.doktorat.text===PHD_DEFAULT)localStorage.removeItem("lib_phd");else localStorage.setItem("lib_phd",j.doktorat.text);localStorage.setItem("lib_phd_upd",j.doktorat.updated);const ta=$("#phdTxt");if(ta)ta.value=phdText()}const dels=j.deleted||{};const local=delMap();
 for(const [id,when] of Object.entries(dels)){if(local[id])continue;const b=books.get(id)||pages.get(id);if(b&&(b.updated||"")<=when){if(books.has(id))await dbDel(id,true);else await pgDel(id,true);local[id]=when;n++}}
 localStorage.setItem("lib_del",JSON.stringify(local));
 for(const raw of (j.books||[])){if(!raw||!raw.id||local[raw.id])continue;const old=books.get(raw.id);if(old&&(old.updated||"")>=(raw.updated||""))continue;const b=Object.assign({},raw);delete b.przypis;if(old&&old.coverData)b.coverData=old.coverData;if(!b.coverData)delete b.coverData;if(old&&old.coverRaw)b.coverRaw=old.coverRaw;if(!b.coverRaw)delete b.coverRaw;await dbPut(b,true);n++}
 for(const raw of (j.pages||[])){if(!raw||!raw.id||local[raw.id]||!books.has(raw.bookId))continue;const old=pages.get(raw.id);if(old&&(old.updated||"")>=(raw.updated||""))continue;const x=Object.assign({},raw);delete x.przypis;if(old&&old.image)x.image=old.image;if(!x.image)delete x.image;await pgPut(x,true);n++}
 return n}
let syncErr="";
async function syncNow(loud,onProg){
 const {repo,tok}=gh();if(!repo||!tok){if(loud)toast(t("syncNoCfg"));return}
 if(!navigator.onLine){if(loud)toast(t("offlineQ"));return}
 if(syncing){syncAgain=true;return}syncing=true;let done=null;syncErr="";drawSync(t("syncBusy"),true);
 try{let sha;
  try{const meta=await ghReq(SYNC_FILE+"?t="+Date.now());sha=meta.sha;
   if(sha&&sha!==localStorage.getItem("lib_gh_sha")){const raw=await ghReq(SYNC_FILE,{headers:{"Accept":"application/vnd.github.raw+json"},type:"text"});const j=typeof raw==="string"?JSON.parse(raw):raw;await mergeRemote(j)}}
  catch(e){if(e.status!==404)throw e}
  const body={message:"Synchronizacja z telefonu "+new Date().toISOString().slice(0,16).replace("T"," "),content:b64utf8(JSON.stringify(exportData(),null,1))};if(sha)body.sha=sha;
  const r=await ghReq(SYNC_FILE,{method:"PUT",data:body,headers:{"Content-Type":"application/json"}});
  localStorage.setItem("lib_gh_sha",r.content.sha);localStorage.setItem("lib_gh_last",new Date().toISOString());
  done=await photoSync(onProg);drawSync(done.ok===done.all?"":`${t("phErr")}: ${done.all-done.ok}`);if(loud){hap("ok");toast(t("syncOk"))}}
 catch(e){const m=e.status===401||e.status===403?t("syncAuth"):e.status===404?t("syncNoRepo"):errMsg(e);syncErr=m;drawSync(m);if(loud)toast(m)}
 finally{syncing=false;if(syncAgain){syncAgain=false;syncSoon(3000)}}
 return done}
function drawSync(msg,busy){const el=$("#syncState");if(!el)return;const {repo,tok}=gh();const last=localStorage.getItem("lib_gh_last");
 el.innerHTML=busy?`<i class="spin"></i> ${esc(msg)}`:esc(msg||(!tok?t("syncOff"):last?`${t("syncLast")} ${new Date(last).toLocaleString(LG)} · ${repo}`:repo))}
function wireSync(){const {repo}=gh();$("#ghRepo").value=repo||"dachomac-arch/biblioteka-dane";drawSync();
 $("#ghSave").onclick=()=>{const r=$("#ghRepo").value.trim().replace(/^https?:\/\/github\.com\//,"").replace(/\/$/,""),k=$("#ghTok").value.trim();
  if(r)localStorage.setItem("lib_gh_repo",r);if(k)localStorage.setItem("lib_gh_tok",k);$("#ghTok").value="";localStorage.removeItem("lib_gh_sha");hap();syncNow(true)};
 $("#ghNow").onclick=()=>syncNow(true);
 if(P.App)P.App.addListener("pause",()=>{if(syncT){clearTimeout(syncT);syncNow()}});
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&syncT){clearTimeout(syncT);syncNow()}})}

/* ---------- Doktorat: ocena przydatności książek ---------- */
const PHD_CH={I:"Przedmiot badań, teza i metoda",II:"Repertuar państwa. Podstawy teoretyczne",III:"Imperium Rosyjskie. Kształtowanie repertuaru",IV:"Rosja Radziecka i ZSRR. Dojrzały repertuar",V:"Federacja Rosyjska. Repertuar po 1991 roku",VI:"Warunki użycia repertuaru",VII:"Trzy ustroje, jeden repertuar"};
const PHD_REL={p:"Podstawowa",w:"Pomocnicza",t:"Tło",n:"Nieprzydatna"};
const PHD_H={H1:"geneza repertuaru",H2:"sąsiad bez sojusznika",H3:"granica",H4:"przedmiot anihilacji",H5:"usuwanie elit",H6:"forma pośrednia"};
const PHD_REG=["carski","radziecki","1991-1993","putinowski"];
const PHD_DEFAULT=`Rozprawa doktorska o polityce etnicznej i ekspansji Rosji. Analizowana jest wyłącznie Rosja, bez porównań z innymi imperiami.

TEZA
Państwo rosyjskie w każdym ustroju stosuje ten sam repertuar pięciu faz, ponieważ w każdym ustroju rozwiązuje ten sam problem. Chce przejąć terytorium sąsiada taniej niż przez podbój, więc wzmacnia żyjącą tam grupę. Po przyłączeniu wzmocniona grupa zagraża jedności państwa, więc Rosja niszczy jej odrębność.
Pięć faz: agitacja, eskalacja, konfrontacja, aneksja (forma pośrednia albo wcielenie), anihilacja. Punkt wyjścia to pojęcie repertuaru Charlesa Tilly’ego. Grupa chroniona zmienia się z ustrojem: wyznaniowa w ustroju carskim, klasa i naród w radzieckim, rodacy w putinowskim. Głównym celem jest terytorium, drugim destabilizacja sąsiada. Finlandia jest najtrudniejszym przypadkiem dla tezy.

HIPOTEZY
H1 Repertuar powstał w monarchii jako opieka nad prawosławnymi za granicą i dojrzał, gdy opiekę nad wyznaniem zastąpiła opieka nad narodem (szkoła, prasa, pobór umożliwiły masową mobilizację).
H2 Rosja przeprowadza pełny repertuar wobec sąsiada, którego nie broni sojusznik zobowiązany traktatem. Wobec sąsiada chronionego takim zobowiązaniem zatrzymuje się na agitacji i eskalacji i używa repertuaru do destabilizacji.
H3 Rosja w tym samym czasie wzmacnia odrębność grupy za granicą i tłumi ją we własnych granicach. Zmiana następuje w chwili przejścia grupy pod władzę Moskwy.
H4 Anihilacja uderza przede wszystkim w odrębność grupy (instytucje, język, Kościół, tożsamość, także tę zbudowaną przez Rosję). Usunięcie przywódców jest jednym z jej elementów.
H5 Rosja usuwa elity, które sama wcześniej wzmocniła, gdy przestają być jej potrzebne, po aneksji albo przy zmianie celu wobec sąsiada (np. rozwiązanie KPP).
H6 Forma pośrednia służy prawomocności przyłączenia wobec odbiorców zewnętrznych. Konflikty zamrożone są jej trwałą postacią.

PLAN
Wstęp
I Przedmiot badań, teza i metoda
II Repertuar państwa. Podstawy teoretyczne
III Imperium Rosyjskie. Kształtowanie repertuaru
IV Rosja Radziecka i ZSRR. Dojrzały repertuar
V Federacja Rosyjska. Repertuar po 1991 roku
VI Warunki użycia repertuaru
VII Trzy ustroje, jeden repertuar
Zakończenie

USTROJE: carski, radziecki, putinowski; lata 1991 do 1993 jako osobny test.
GŁÓWNE PRZYPADKI: Kaukaz (Gruzja, Abchazja, Osetia, Armenia, Azerbejdżan, górale), Asyryjczycy, Ukraina; także Azja Środkowa i Kazachstan, Finlandia, Iran 1945 i 1946.`;
const phdText=()=>localStorage.getItem("lib_phd")||PHD_DEFAULT;
const phdBusy=new Set(),phdErr={};
function parsePhd(txt){txt=String(txt||"").replace(/```(?:json)?/g,"");const starts=[];for(let i=0;i<txt.length;i++)if(txt[i]==="{")starts.push(i);
 for(const st of starts){let d=0,q=false,e=false;for(let i=st;i<txt.length;i++){const c=txt[i];if(q){if(e)e=false;else if(c==="\\")e=true;else if(c==='"')q=false;continue}if(c==='"')q=true;else if(c==="{")d++;else if(c==="}"&&--d===0){try{const o=JSON.parse(txt.slice(st,i+1));if(o&&typeof o==="object"&&"rel" in o)return o}catch(_){}break}}}return null}
let phdBg=false;
async function phdBackground(){if(phdBg||phdRunning||!localStorage.getItem("lib_key")||!navigator.onLine)return;phdBg=true;
 try{const L=[...books.values()].filter(b=>b.title&&!b.phd&&!phdErr[b.id]).sort((a,b)=>(b.created||"").localeCompare(a.created||"")).slice(0,25);for(const b of L){if(!navigator.onLine)break;await assessPhd(b.id)}}finally{phdBg=false}}
function phdCard(b){const p=b.phd,busy=phdBusy.has(b.id);const spin=busy?`<i class="spin"></i>`:ico("sparkle");
 if(!p)return `<div class="card phd"><h4>${esc(t("phdH"))}</h4><p class="hint" style="margin:0 0 10px">${esc(busy?t("phdBusy"):phdErr[b.id]?t("phdFail")+" "+phdErr[b.id]:t("phdEmpty"))}</p><div class="actions"><button class="btn ghost sm" id="bPhd" ${busy?"disabled":""}>${spin}${esc(t("phdRate"))}</button></div></div>`;
 const chips=[fbtn("phd_rel",p.rel,PHD_REL[p.rel]||p.rel,"tag link rel rel-"+p.rel)].concat(list(p.ch).map(c=>fbtn("phd_ch",c,c+" "+(PHD_CH[c]||"").split(".")[0])),list(p.h).map(h=>fbtn("phd_h",h,h+" "+(PHD_H[h]||""))),list(p.reg).map(r=>fbtn("phd_reg",r)),list(p.cases).map(c=>fbtn("phd_case",c)));
 return `<div class="card phd"><h4>${esc(t("phdH"))}</h4><div class="tags">${chips.join("")}</div>${p.note?`<p class="phd-note">${esc(p.note)}</p>`:""}<p class="hint">${esc(t(p.by==="ty"?"phdByYou":p.sure===false?"phdGuess":"phdByC"))}</p><div class="actions"><button class="btn ghost sm" id="bPhd" ${busy?"disabled":""}>${spin}${esc(t("phdAgain"))}</button><button class="btn ghost sm" id="bPhdEd">${ico("pen")}${esc(t("phdEdit"))}</button></div></div>`}
async function assessPhd(id,loud){const b=books.get(id);if(!b||!b.title||phdBusy.has(id))return;
 if(!localStorage.getItem("lib_key")){if(loud)toast(t("noKey"));return}if(!navigator.onLine){if(loud)toast(t("offlineQ"));return}
 phdBusy.add(id);bobBusy("p"+id,t("bobPhd"));if(cur===id&&bookTab==="info")drawBook();
 try{
  const ps=pagesOf(id).map(x=>(x.page?`s. ${x.page}. `:"")+String(x.text||"").slice(0,3000)).join("\n\n").slice(0,12000);
  const known=JSON.stringify({tytul:b.title,tytul_tr:b.title_tr||"",podtytul:b.subtitle||"",tom:b.volume||"",autorzy:list(b.authors),redaktorzy:list(b.editors),wydawca:b.publisher||"",miejsce:b.place||"",rok:b.year||"",przedruk_wydania:b.reprint_of||"",tytul_oryginalu:b.title_orig||"",jezyk:b.language||"",tematy:list(b.tags),kraje:list(b.countries),notatki:b.notes||""});
  const prev=b.phd&&b.phd.by==="ty"?`\nWłaściciel sam poprawił wcześniejszą ocenę tej książki: ${JSON.stringify(b.phd)}. Uwzględnij jego poprawki.`:"";
  const r=await claude({messages:[{role:"user",content:`Pomagasz doktorantowi wykorzystać jego domową bibliotekę. Oto jego rozprawa.\n\n${phdText()}\n\nOceń, jak przyda mu się ta książka z jego półki.\nKsiążka: ${known}${ps?`\nPrzepisane strony z tej książki (na przykład spis treści):\n${ps}`:""}${prev}\n\nJeśli nie znasz dobrze treści książki, sprawdź ją w sieci (opis wydawcy, spis treści, recenzje). Oceniaj wyłącznie przydatność dla tej rozprawy o Rosji i nie proponuj porównań z innymi imperiami. Pole rel to p (podstawowa), w (pomocnicza), t (tło) albo n (nieprzydatna). Pole ch to rzymskie numery rozdziałów z planu (I do VII). Pole h to hipotezy H1 do H6, które książka może wesprzeć albo podważyć. Pole reg to ustroje spośród carski, radziecki, 1991-1993, putinowski. Pole cases to przypadki, na przykład Kaukaz, Asyryjczycy, Ukraina, Azja Środkowa, Kazachstan, Finlandia, Iran. Pole note to dwa lub trzy zdania po polsku o tym, co konkretnie z niej wziąć i do którego rozdziału lub hipotezy, a przy nieprzydatnej jedno krótkie zdanie. Pisz bez myślników i dwukropków. Pole sure ma wartość true, jeśli znasz treść książki albo widziałeś jej spis treści, i false, jeśli oceniasz po samym opisie. Odpowiedz wyłącznie JSON: {"rel":"","ch":[],"h":[],"reg":[],"cases":[],"note":"","sure":true}`}],tools:[{type:"web_search_20250305",name:"web_search",max_uses:3}],max_tokens:1500});
  const o=parsePhd(r.content.filter(c=>c.type==="text").map(c=>c.text).join(""));if(!o)throw new Error("Claude nie zwrócił oceny w oczekiwanym formacie");
  const x=books.get(id);if(!x)return;const rw=String(o.rel||"").toLowerCase().trim();const rel=/^pom|^w/.test(rw)?"w":/^pod|^p/.test(rw)?"p":/^t/.test(rw)?"t":/^n/.test(rw)?"n":"";
  x.phd={rel:PHD_REL[rel]?rel:"t",ch:[...new Set(list(o.ch).map(c=>(String(c).toUpperCase().match(/\b[IVX]+\b/g)||[]).pop()||"").filter(c=>PHD_CH[c]))],h:list(o.h).map(h=>String(h).toUpperCase().replace(/\s/g,"")).filter(h=>PHD_H[h]),reg:list(o.reg).map(s=>s.toLowerCase()).filter(s=>PHD_REG.includes(s)),cases:list(o.cases),note:String(o.note||"").trim(),sure:o.sure!==false,by:"claude",at:new Date().toISOString()};
  await dbPut(x);delete phdErr[id];if(loud){hap("ok");toast(t("phdDone"))}
 }catch(e){phdErr[id]=errMsg(e);if(loud)toast(phdErr[id])}finally{phdBusy.delete(id);bobDone("p"+id);if(cur===id&&bookTab==="info")drawBook()}}
function autoPhd(id){const b=books.get(id);if(b&&b.title&&!b.phd&&localStorage.getItem("lib_key"))assessPhd(id)}
let phdRunning=false;
async function phdQueue(all){if(phdRunning)return;const L=[...books.values()].filter(b=>b.title&&(all||!b.phd)&&!(all&&b.phd&&b.phd.by==="ty"));if(!L.length){toast(t("phdNone"));return}
 if(!localStorage.getItem("lib_key")){toast(t("noKey"));return}phdRunning=true;toast(`${t("phdRun")} ${L.length}`);try{for(const b of L)await assessPhd(b.id)}finally{phdRunning=false}toast(t("phdDone"))}
function openPhdIndex(){const own=[...books.values()].filter(b=>shelfMode==="wish"?b.wish:!b.wish);const cnt=(type,v)=>own.filter(b=>filMatch({type,value:v},b)).length;
 const row=(type,vals,lab)=>vals.map(v=>[v,cnt(type,v)]).filter(x=>x[1]).map(([v,n])=>`<button class="tag link" data-fil="${esc(type+":"+v)}">${esc(lab?lab(v):v)} <b>${n}</b></button>`).join("");
 const cases=[...new Set(own.flatMap(b=>b.phd?list(b.phd.cases):[]))].sort((a,b)=>col().compare(a,b));const missing=own.filter(b=>b.title&&!b.phd).length;
 const sec=(h,html)=>html?`<h4 class="phd-h">${esc(h)}</h4><div class="tags">${html}</div>`:"";
 $("#dlgIn").innerHTML=`<h3>${esc(t("phdH"))}</h3>${sec(t("phdRel"),row("phd_rel",["p","w","t"],v=>PHD_REL[v]))}${sec(t("phdCh"),row("phd_ch",Object.keys(PHD_CH),v=>v+" "+PHD_CH[v].split(".")[0]))}${sec(t("phdHyp"),row("phd_h",Object.keys(PHD_H),v=>v+" "+PHD_H[v]))}${sec(t("phdReg"),row("phd_reg",PHD_REG))}${sec(t("phdCases"),row("phd_case",cases))}
 <div class="dlg-btns" style="margin-top:16px">${missing?`<button class="btn" id="phdRunB">${ico("sparkle")}${esc(t("phdAll"))} (${missing})</button>`:""}<button class="btn ghost" id="phdClose">${esc(t("close"))}</button></div>`;
 const close=()=>{$("#dlg").classList.remove("on");popLayer("dlg")};
 $("#phdClose").onclick=close;const rb=$("#phdRunB");if(rb)rb.onclick=()=>{close();phdQueue()};
 $("#dlg").classList.add("on");pushLayer("dlg",close);hap()}
function wirePhd(){const ta=$("#phdTxt");if(!ta)return;ta.value=phdText();
 $("#phdSave").onclick=()=>{const v=ta.value.trim();if(!v||v===PHD_DEFAULT)localStorage.removeItem("lib_phd");else localStorage.setItem("lib_phd",v);localStorage.setItem("lib_phd_upd",new Date().toISOString());hap("ok");toast(t("saved"));syncSoon()};
 $("#phdDef").onclick=()=>{ta.value=PHD_DEFAULT};
 $("#phdAllB").onclick=()=>phdQueue(false);$("#phdReB").onclick=()=>phdQueue(true);
 const pb=$("#phdBtn");if(pb)pb.onclick=openPhdIndex}

/* ---------- Boblio nad aplikacją ---------- */
const bobJobs=new Map();let bobNews=false;
function bobBusy(k,msg){bobJobs.set(k,msg);bobDraw()}
function bobDone(k){bobJobs.delete(k);bobDraw()}
function bobDraw(){const el=$("#bob");if(!el)return;const busy=bobJobs.size>0;const msg=[...bobJobs.values()].pop()||"";
 el.classList.toggle("busy",busy);el.classList.toggle("news",!busy&&bobNews);
 el.hidden=localStorage.getItem("lib_bob_off")==="1"||curView==="v-boblio";
 const say=$("#bobSay");say.textContent=busy?msg:bobNews?t("bobNews"):"";say.classList.toggle("on",!!say.textContent);
 const r=el.getBoundingClientRect();say.classList.toggle("left",r.left>innerWidth/2)}
function bobFace(){const el=$("#bob");const img=localStorage.getItem("lib_bob_img");document.documentElement.style.setProperty("--bobimg",img?`url("${img}")`:"url(img/boblio.svg)");if(!el)return;const f=el.querySelector(".bob-face");el.classList.toggle("photo",!!img);
 if(img)f.innerHTML=`<img src="${img}" alt="">`;else fetch("img/boblio.svg").then(r=>r.text()).then(x=>{f.innerHTML=x}).catch(()=>{})}
async function bobSetImg(file){const u=URL.createObjectURL(file);try{const im=new Image();await new Promise((ok,no)=>{im.onload=ok;im.onerror=no;im.src=u});const s=Math.min(im.width,im.height);const sx=(im.width-s)/2,sy=im.height>im.width?Math.max(0,(im.height-s)*.15):0;
 const c=document.createElement("canvas");c.width=c.height=360;c.getContext("2d").drawImage(im,sx,sy,s,s,0,0,360,360);localStorage.setItem("lib_bob_img",/png|webp/i.test(file.type)?c.toDataURL("image/png"):c.toDataURL("image/jpeg",.86));bobFace();hap("ok");toast(t("saved"))}finally{URL.revokeObjectURL(u)}}
function bobInit(){const el=document.createElement("div");el.id="bob";el.innerHTML=`<div id="bobSay"></div><svg class="bob-spin" viewBox="0 0 40 40">${[...Array(8)].map((_,i)=>`<line x1="20" y1="4" x2="20" y2="11" transform="rotate(${i*45} 20 20)" style="opacity:${(.25+i*.1).toFixed(2)}"/>`).join("")}</svg><svg class="bob-cape" viewBox="0 0 100 100"><defs><linearGradient id="capeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8312f"/><stop offset="1" stop-color="#8e1c22"/></linearGradient></defs><path d="M22 34C12 54 6 78 2 98c16-6 30-2 48 0 18-2 32-6 48 0-4-20-10-44-20-64z" fill="url(#capeG)"/><path d="M30 40c-6 18-10 36-12 54M70 40c6 18 10 36 12 54M50 42v54" stroke="#6e1218" stroke-width="1.6" fill="none" opacity=".45"/></svg><i class="bob-face"></i><svg class="bob-emb" viewBox="0 0 40 40"><path d="M20 2l15 6v11c0 9-6 16-15 19C11 35 5 28 5 19V8z" fill="#f2c14e" stroke="#a87412" stroke-width="2"/><path d="M11 14c3-1 6-1 9 1 3-2 6-2 9-1v13c-3-1-6-1-9 1-3-2-6-2-9-1z" fill="#fff8e6" stroke="#8e1c22" stroke-width="1.6" stroke-linejoin="round"/><path d="M20 15v13" stroke="#8e1c22" stroke-width="1.4"/></svg><i class="bob-sp s0"></i><i class="bob-sp s1"></i><i class="bob-sp s2"></i><i class="bob-sp s3"></i><b class="bob-dot"></b>`;document.body.append(el);bobFace();
 const W=62;let pos;try{pos=JSON.parse(localStorage.getItem("lib_bob")||"null")}catch(e){}
 const place=(x,y)=>{x=Math.max(6,Math.min(innerWidth-W-6,x));y=Math.max(60,Math.min(innerHeight-W-96,y));el.style.left=x+"px";el.style.top=y+"px";return{x,y}};
 pos=place(pos?pos.x*innerWidth:innerWidth-W-12,pos?pos.y*innerHeight:innerHeight-W-150);
 let sx,sy,ox,oy,moved=false,id=null;
 el.addEventListener("pointerdown",e=>{id=e.pointerId;el.setPointerCapture(id);sx=e.clientX;sy=e.clientY;const r=el.getBoundingClientRect();ox=r.left;oy=r.top;moved=false;el.classList.add("drag")});
 el.addEventListener("pointermove",e=>{if(e.pointerId!==id)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!moved&&Math.hypot(dx,dy)<8)return;moved=true;place(ox+dx,oy+dy);bobDraw()});
 const end=e=>{if(e.pointerId!==id)return;id=null;el.classList.remove("drag");
  if(moved){const r=el.getBoundingClientRect();const x=r.left+W/2<innerWidth/2?6:innerWidth-W-6;const p=place(x,r.top);localStorage.setItem("lib_bob",JSON.stringify({x:p.x/innerWidth,y:p.y/innerHeight}));hap();setTimeout(bobDraw,320)}
  else{bobNews=false;showView("v-boblio");bobDraw()}};
 el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);
 addEventListener("resize",()=>{const r=el.getBoundingClientRect();place(r.left,r.top)});
 const bi=$("#bobImgIn");if(bi)bi.onchange=e=>{const f=e.target.files[0];e.target.value="";if(f)bobSetImg(f)};const br=$("#bobImgDel");if(br)br.onclick=()=>{localStorage.removeItem("lib_bob_img");bobFace();toast(t("saved"))};
 const tg=$("#bobTog");if(tg){tg.checked=localStorage.getItem("lib_bob_off")!=="1";tg.onchange=()=>{if(tg.checked)localStorage.removeItem("lib_bob_off");else localStorage.setItem("lib_bob_off","1");bobDraw()}}
 bobDraw()}

/* ---------- Okładki i zdjęcia w prywatnym repozytorium ---------- */
/* Każde zdjęcie to osobny plik tekstowy (data URL). Suma SHA pliku w GitHub mówi, czego brakuje po której stronie. */
async function ghApi(path,data,method){const {repo,tok}=gh();return await http(`https://api.github.com/repos/${repo}${path}`,{method:method||(data?"POST":"GET"),headers:{"Authorization":"Bearer "+tok,"Accept":"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28","Content-Type":"application/json"},data:data||null})}
const shaMem=new Map();
async function blobSha(path,str){const m=shaMem.get(path);if(m&&m[0]===str)return m[1];const by=new TextEncoder().encode(str),h=new TextEncoder().encode(`blob ${by.length}\0`),all=new Uint8Array(h.length+by.length);all.set(h);all.set(by,h.length);
 const x=[...new Uint8Array(await crypto.subtle.digest("SHA-1",all))].map(v=>v.toString(16).padStart(2,"0")).join("");shaMem.set(path,[str,x]);return x}
const PH={cover:"zdjecia/okladki/",raw:"zdjecia/oryginaly/",page:"zdjecia/strony/",bob:"zdjecia/boblio.txt"};
const okId=id=>/^[\w-]+$/.test(id);
function localPhotos(){const m=new Map();for(const b of books.values())if(b.coverData&&!b.draft&&okId(b.id))m.set(PH.cover+b.id+".txt",b.coverData);for(const b of books.values())if(b.coverRaw&&!b.draft&&okId(b.id))m.set(PH.raw+b.id+".txt",b.coverRaw);for(const x of pages.values())if(x.image&&okId(x.id))m.set(PH.page+x.id+".txt",x.image);const bi=localStorage.getItem("lib_bob_img");if(bi)m.set(PH.bob,bi);return m}
async function savePhoto(path,data){const id=path.split("/").pop().replace(/\.txt$/,"");
 if(path===PH.bob){localStorage.setItem("lib_bob_img",data);bobFace();return}
 if(path.startsWith(PH.cover)){const b=books.get(id);if(b){b.coverData=data;await dbPut(b,true)}}else if(path.startsWith(PH.raw)){const b=books.get(id);if(b){b.coverRaw=data;await dbPut(b,true)}}else{const x=pages.get(id);if(x){x.image=data;await pgPut(x,true)}}}
async function photoHead(){const br=(await ghApi("?t="+Date.now())).default_branch;const c=(await ghApi(`/git/ref/heads/${br}?t=${Date.now()}`)).object.sha;const tr=(await ghApi("/git/commits/"+c)).tree.sha;const L=await ghApi(`/git/trees/${tr}?recursive=1`);if(L.truncated)throw new Error("GitHub: lista plików jest niepełna");
 return{br,c,tr,remote:new Map((L.tree||[]).filter(f=>f.type==="blob"&&f.path.startsWith("zdjecia/")).map(f=>[f.path,f.sha]))}}
async function photoSync(onProg){
 let known={};try{known=JSON.parse(localStorage.getItem("lib_ph")||"{}")}catch(e){}const keep=()=>localStorage.setItem("lib_ph",JSON.stringify(known));
 const want=path=>{if(path===PH.bob)return !known[path];const id=path.split("/").pop().replace(/\.txt$/,"");return path.startsWith(PH.cover)||path.startsWith(PH.raw)?books.has(id):pages.has(id)};
 let head=await photoHead();const loc=localPhotos(),up=[],down=[],rm=[],dels=delMap();
 for(const [path,data] of loc){const l=await blobSha(path,data),r=head.remote.get(path);if(l===r)known[path]=l;else if(r&&known[path]===l)down.push(path);else up.push(path)}
 for(const path of head.remote.keys())if(!loc.has(path)){const id=path.split("/").pop().replace(/\.txt$/,"");if(dels[id]||(path===PH.bob&&known[path]))rm.push(path);else if(want(path))down.push(path)}
 const all=up.length+down.length;let n=0;const tick=()=>{n++;onProg&&onProg(n,all);if(n%5===0||n===all)drawSync(`${t("syncBusy")} ${t("phCnt")} ${n}/${all}`,true)};
 // pobieranie, po 4 naraz
 const q=[...down];await Promise.all([0,1,2,3].map(async()=>{while(q.length){const path=q.shift();const d=await ghReq(path,{headers:{"Accept":"application/vnd.github.raw+json"},type:"text"});if(!/^data:image\//.test(String(d)))throw new Error(path);await savePhoto(path,String(d).trim());known[path]=head.remote.get(path);tick()}}));
 keep();
 // wysyłanie paczkami, każda paczka to jeden zapis
 let i=0;while(i<up.length||rm.length){const part=[];let size=0;while(i<up.length&&part.length<25&&size<1500000){const d=loc.get(up[i]);part.push([up[i],d]);size+=d.length;i++}
  const tree=part.map(([path,content])=>({path,mode:"100644",type:"blob",content})).concat(rm.splice(0).map(path=>({path,mode:"100644",type:"blob",sha:null})));
  for(let tryN=0;;tryN++){try{const tr=await ghApi("/git/trees",{base_tree:head.tr,tree});const c=await ghApi("/git/commits",{message:"Okładki i zdjęcia z telefonu",tree:tr.sha,parents:[head.c]});await ghApi("/git/refs/heads/"+head.br,{sha:c.sha},"PATCH");head={...head,c:c.sha,tr:tr.sha};break}
   catch(e){if(tryN>=2||![409,422].includes(e.status))throw e;const rs=tree.filter(x=>x.sha===null);head=await photoHead();for(const x of rs)if(!head.remote.has(x.path))tree.splice(tree.indexOf(x),1);if(!tree.length)break}}
  for(const [path,d] of part){known[path]=await blobSha(path,d);tick()}keep()}
 for(const k of Object.keys(known))if(!loc.has(k)&&!head.remote.has(k))delete known[k];keep();
 // kontrola: porównanie z tym, co naprawdę jest w repozytorium
 const fin=(up.length||down.length)?await photoHead():head;const now=localPhotos();let ok=0;for(const [path,d] of now)if(fin.remote.get(path)===await blobSha(path,d))ok++;
 return{ok,all:now.size}}

/* ---------- Przenoszenie na inny telefon ---------- */
const APK="https://github.com/dachomac-arch/biblioteka/releases/latest/download/Biblioteka.apk";
const MV="BIBLIOTEKA1:";
const counts=()=>({b:[...books.values()].filter(b=>!b.draft).length,c:[...books.values()].filter(b=>b.coverData&&!b.draft).length,p:[...pages.values()].filter(x=>books.has(x.bookId)).length,i:[...pages.values()].filter(x=>x.image&&books.has(x.bookId)).length});
const cntTxt=n=>t("mvCnt").replace("{b}",n.b).replace("{c}",n.c).replace("{p}",n.p).replace("{i}",n.i);
function qrSvg(txt){const q=qrcode(0,"L");q.addData(txt,"Byte");q.make();return q.createSvgTag({cellSize:4,margin:16,scalable:true})}
let mvOn=false;
function mvShow(h,p,mid,btns){const el=$("#move");el.innerHTML=`<div class="slide">${mid||""}<h2>${esc(h)}</h2><p>${esc(p)}</p></div><div class="mvbtns">${btns.map((b,i)=>`<button class="btn big ${b.cls||""}" data-i="${i}">${esc(b.label)}</button>`).join("")}</div>`;
 el.querySelectorAll("[data-i]").forEach(x=>x.onclick=()=>{hap();btns[+x.dataset.i].fn()});if(!mvOn){mvOn=true;el.classList.add("on");pushLayer("move",mvHide)}}
function mvHide(){mvOn=false;$("#move").classList.remove("on");$("#move").innerHTML="";popLayer("move")}
const mvSpin=`<i class="spin mvspin"></i><div class="mvbar"><i></i></div>`;
const mvProg=(n,all)=>{const b=$("#move .mvbar i");if(b)b.style.width=Math.round(100*n/Math.max(1,all))+"%"};
async function fullSync(){for(let k=0;k<2;k++){while(syncing)await new Promise(r=>setTimeout(r,300));clearTimeout(syncT);const r=await syncNow(false,mvProg);if(r)return r}return null}
function moveOut(){const {repo,tok}=gh();if(!repo||!tok){dialog({icon:"cloud",title:t("mvOut"),text:t("mvNoCfg"),buttons:[{label:t("ok"),value:1}]});return}
 mvShow(t("mv1H"),t("mv1P"),`<div class="qr">${qrSvg(APK)}</div>`,[{label:t("next"),fn:moveCode},{label:t("cancel"),cls:"ghost",fn:mvHide}])}
async function moveCode(){mvShow(t("mvSave"),t("mvSaveP"),mvSpin,[{label:t("cancel"),cls:"ghost",fn:mvHide}]);
 if(!navigator.onLine)syncErr=t("offlineQ");const r=navigator.onLine?await fullSync():null;if(!mvOn)return;
 if(!r||r.ok<r.all){hap("warn");mvShow(t("mvFail"),`${r?`${r.ok}/${r.all}. `:""}${syncErr}`,`<div class="bigic" style="background:var(--accent)">${ico("alert")}</div>`,[{label:t("mvRetry"),fn:moveCode},{label:t("mvClose"),cls:"ghost",fn:mvHide}]);return}
 const {repo,tok}=gh(),n=counts();const g=k=>localStorage.getItem(k)||"";
 const code=MV+JSON.stringify({r:repo,t:tok,k:g("lib_key"),l:LG,o:sortBy,w:viewMode,s:g("lib_spk"),x:g("lib_bob_off"),n:[n.b,n.c,n.p,n.i]});
 hap("ok");mvShow(t("mv2H"),t("mv2P"),`<div class="qr">${qrSvg(code)}</div><small class="mvn">${esc(cntTxt(n))}</small>`,[{label:t("done"),fn:mvHide}])}
async function moveIn(){let txt="";const S=P.BarcodeScanner;
 if(S){try{await scanModule(S);const r=await S.scan({formats:["QR_CODE"]});txt=String(r.barcodes?.[0]?.rawValue||r.barcodes?.[0]?.displayValue||"")}catch(e){if(!/cancel/i.test(errMsg(e)))toast(errMsg(e));return}if(!txt)return}
 else{const v=await askText(t("mvIn"),t("mvInS"),"",true);txt=v&&v[0]||"";if(!txt)return}
 await moveApply(txt)}
async function moveApply(txt){let d=null;try{if(txt.startsWith(MV))d=JSON.parse(txt.slice(MV.length))}catch(e){}
 if(!d||!d.r||!d.t){hap("warn");await dialog({icon:"alert",title:t("mvIn"),text:t("mvBad"),buttons:[{label:t("ok"),value:1}]});return}
 const st=(k,v)=>{if(v)localStorage.setItem(k,v)};st("lib_gh_repo",d.r);st("lib_gh_tok",d.t);st("lib_key",d.k);st("lib_lang",d.l);st("lib_sort",d.o);st("lib_view",d.w);st("lib_spk",d.s);st("lib_bob_off",d.x);localStorage.removeItem("lib_gh_sha");
 if(d.l)LG=d.l;if(d.o)sortBy=d.o;if(d.w)viewMode=d.w;speakOn=d.s==="1";drawSpk();
 localStorage.setItem("lib_onb","1");$("#onb").classList.remove("on");popLayer("onb");applyLang();$("#ghRepo").value=d.r;const tg=$("#bobTog");if(tg)tg.checked=d.x!=="1";bobDraw();
 await moveRun({b:d.n[0],c:d.n[1],p:d.n[2],i:d.n[3]})}
async function moveRun(old){mvShow(t("mvGet"),t("mvSaveP"),mvSpin,[]);const r=await fullSync();refreshAll();const n=counts();
 const good=r&&r.ok===r.all&&["b","c","p","i"].every(k=>n[k]>=old[k]);
 if(good){hap("ok");mvShow(t("mvDone"),`${cntTxt(n)} ${t("mvSame")}`,`<div class="bigic" style="background:var(--ink)">${ico("check")}</div>`,[{label:t("start"),fn:()=>{mvHide();showView("v-shelf")}}])}
 else{hap("warn");mvShow(t("mvMiss"),`${cntTxt(n)} ${t("mvMissP")}${cntTxt(old)} ${syncErr} ${t("mvKeep")}`,`<div class="bigic" style="background:var(--accent)">${ico("alert")}</div>`,[{label:t("mvRetry"),fn:()=>moveRun(old)},{label:t("mvClose"),cls:"ghost",fn:mvHide}])}}
$("#mvOutBtn").onclick=moveOut;$("#mvInBtn").onclick=moveIn;

/* ---------- Powitanie ---------- */
let onbI=0;
function drawOnb(){const S=[{ill:true,h:"o1h",p:"o1p"},{ic:"plus",c:"var(--accent)",h:"o2h",p:"o2p"},{ic:"quote",c:"var(--ink)",h:"o3h",p:"o3p"}];const s=S[onbI];
 $("#onb").innerHTML=`<div style="text-align:right"><button class="ico" id="onbSkip" style="color:var(--mut);font-size:15px">${esc(t("skip"))}</button></div><div class="slide" key="${onbI}">${s.ill?`<div class="ill"><img src="img/art.jpg" alt=""></div>`:`<div class="bigic" style="background:${s.c}">${ico(s.ic)}</div>`}<h2>${esc(t(s.h))}</h2><p>${esc(t(s.p))}</p></div><div class="dots">${S.map((_,i)=>`<i class="${i===onbI?"on":""}"></i>`).join("")}</div><button class="btn primary big" id="onbNext">${esc(t(onbI<S.length-1?"next":"start"))}</button>${onbI===0?`<button class="btn ghost big" id="onbMove" style="margin-top:10px">${esc(t("mvHave"))}</button>`:""}`;const om=$("#onbMove");if(om)om.onclick=()=>{hap();moveIn()};
 $("#onbSkip").onclick=endOnb;$("#onbNext").onclick=()=>{hap();if(onbI<S.length-1){onbI++;drawOnb()}else endOnb()}}
function startOnb(){onbI=0;drawOnb();$("#onb").classList.add("on");pushLayer("onb",endOnb)}
function endOnb(){$("#onb").classList.remove("on");popLayer("onb");localStorage.setItem("lib_onb","1")}
$("#onbAgain").onclick=startOnb;

/* ---------- Odświeżanie i start ---------- */
function refreshAll(){renderStats();renderShelf();renderQuotes();drawKey();if(cur&&$("#book").classList.contains("on"))drawBook();if(addPanel==="result"&&$("#addSheet").classList.contains("on"))drawResult();requestAnimationFrame(()=>{moveInd($("#shelfSeg"));moveInd($("#langSeg"))})}
window.addEventListener("resize",()=>{moveInd($("#shelfSeg"));moveInd($("#btabs"))});
(async()=>{
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 await openDB();(await getAll("books")).forEach(b=>books.set(b.id,b));(await getAll("pages")).forEach(x=>pages.set(x.id,x));
 applyLang();drawSpk();drawSuggest();bub(t("hello"),"ai");$("#shelf").classList.add("stagger");
 $("#aboutTxt").textContent=`Biblioteka · wersja 1.__BUILD__ · ${isNative?"Android":"przeglądarka"}`;
 if(!localStorage.getItem("lib_onb"))startOnb();
 wireSync();wirePhd();bobInit();runQueue();setTimeout(phdBackground,9000);if(gh().tok)setTimeout(()=>syncNow(),2500);
})();
