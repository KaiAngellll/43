// аннотация типа. указываем тип переменной вручную
let id: number = 5;    // число
let company: string = "Corporation";   // строка
let isPublished: boolean = true;   // логическое значение (истина/ложь)
let tags: string[] = ["TypeScript", "JavaScript"];   // массив строк

let x: any = 10;   // any — отключает проверку типов 

console.log({id, company, isPublished, tags, x});   

// Интерфейс — задаёт форму объекта
interface User {
    id: number;
    name: string;
    age?: number;   // знак ? означает, что поля может не быть
    greet: (message: string) => void;   // функция, которая принимает строку и ничего не возвращает
}

// создаём объект, который соответствует интерфейсу User
const user: User = {
    id: 1,
    name: "Anna",
    greet: (message: string) => console.log(message),
};

// проверяем, есть ли необязательное поле age
console.log(user.age === undefined ? "Возраст пользователя не указан" : user.age);
user.greet("Hello from user.greet()");

// типы функций (параметры и возвр значение)

// у функции явно указаны типы параметров и тип возвращаемого значения
function concatValues(a: string, b: string): string {
    return a + " " + b;  // возвращает строку
}

console.log(concatValues("hello", "world"));

// объединение (UNION) и псевдоним типа (TYPE ALIAS)

// псевдоним типа — даём новое имя существующему типу
// Union — значение может быть строкой ИЛИ числом
type Id = string | number;

function printId(value: Id): void {
    console.log(`ID равен ${value}`);
}

printId("ID 123");   // передали строку
printId(123);  // передали число

//пересечение (склеиваем два интерфейса)
interface BusinessPartner {
    name: string;
    creditScore: number;
}

interface UserIdentity {
    id: number;
    email: string;
}

// оператор & склеивает два интерфейса в один тип 
type Employee = BusinessPartner & UserIdentity;

function signContract(employee: Employee): void {
    console.log(
        `Контракт подписан: ${employee.name}, почта: ${employee.email}, кредитный рейтинг: ${employee.creditScore}`
    );
}

signContract({
    name: "Anna",
    creditScore: 800,
    id: 23,
    email: "anna@gmail.com",
});

// перечисление (ENUM)

// Enum — набор имён для конкретных значений
enum LoginError {
    Unauthorized = "unauthorized",
    NoUser = "no_user",
    WrongCredentials = "wrong_credentials",
    Internal = "internal",
}

function printLoginErrorMessage(error: LoginError): void {
    switch (error) {
        case LoginError.Unauthorized:
            console.log("Пользователь не авторизован");
            return;
        case LoginError.NoUser:
            console.log("Пользователь с таким именем не найден");
            return;
        case LoginError.WrongCredentials:
            console.log("Неверный логин или пароль");
            return;
        default:
            console.log("Внутренняя ошибка сервера");
            return;
    }
}

printLoginErrorMessage(LoginError.Unauthorized);
printLoginErrorMessage(LoginError.NoUser);
printLoginErrorMessage(LoginError.WrongCredentials);
printLoginErrorMessage(LoginError.Internal);

// обобзенные типы (GENERICS)

// обобщенный класс — работает с любым типом данных
class StorageContainer<T> {
    private contents: T[] = [];

    addItem(item: T): void {
        this.contents.push(item);
    }

    getItem(index: number): T | undefined {
        return this.contents[index];
    }
}

// используем с типом string (строки)
const usernames = new StorageContainer<string>();
usernames.addItem("Анна");
usernames.addItem("Echo BR");
console.log(usernames.getItem(0));

// используем с типом number (числа)
const friendCounts = new StorageContainer<number>();
friendCounts.addItem(23);
friendCounts.addItem(56);
console.log(friendCounts.getItem(1));

// READONLY

// readonly — поле можно только читать, менять запрещено
interface EmployeeReadOnly {
    readonly employeeId: number;  // только чтение
    name: string;   // можно изменять
    readonly startDate: Date;   // только чтение
    department: string;
}

const emp: EmployeeReadOnly = {
    employeeId: 1,
    name: "Анна",
    startDate: new Date(),
    department: "Финансовый отдел",
};

emp.name = "Jessica";
// emp.employeeId = 2; // Ошибка! employeeId доступен только для чтения
console.log(emp);