# Lumen → Bloodeman port durumu

Kaynak: `lucid-softworks/lumen` sürüm 0.1.12 — 15 crate, ~389.000 satır Rust,
53.400 test262 testi. "Birebir aynı" hedefi için yol haritası ve şu anki durum.

## Crate → paket eşlemesi

| Lumen crate | Lumen satırı | Bloodeman karşılığı | Durum |
|---|---:|---|---|
| `crates/lumen/token.rs` | 288 | `pkg/bloodeman/token.blood` | Var (token türleri, anahtar kelimeler) |
| `crates/lumen/lexer.rs` | 1.353 | `pkg/bloodeman/lexer.blood` | Var (regex literal hariç) |
| `crates/lumen/ast.rs` | 859 | `pkg/bloodeman/ast.blood` | Var (arena tabanlı) |
| `crates/lumen/parser.rs` | 5.181 | `pkg/bloodeman/parser.blood` | Kısmi (aşağıdaki eksikler) |
| `crates/lumen/value.rs` | 1.788 | `pkg/bloodeman/value.blood` | Kısmi (arena değerleri) |
| `crates/lumen/interpreter.rs` | 10.491 | `pkg/bloodeman/vm.blood` | Kısmi ağaç yürüyücü |
| `crates/lumen/builtins/` | ~883 KB | `pkg/bloodeman/builtins.blood` | Kısmi standart kütüphane |
| `crates/lumen/bytecode*`, `jit*`, `jit_ir*` | ~80.000+ | — | Yok |
| `crates/lumen/intl`, `temporal`, `cldr*` | ~60.000+ | — | Yok |
| `crates/lumen/regex*` | ~16.000 | — | Yok |
| `crates/lumen/modules.rs` | 2.388 | — | Yok |
| `crates/lumen-cli` | 14.216 | `cli/main.blood` | Minimal (`-v`, `-e`, dosya, stdin) |
| `crates/lumen-runtime` | 22.175 | — | Yok |
| `crates/lumen-node` | 15.457 | — | Yok |
| `crates/lumen-web` | 9.087 | — | Yok |
| `crates/lumen-tls` | 1.316 | — | Yok |
| `crates/lumen-fs` | 856 | — | Yok |
| `crates/lumen-timers` | 776 | — | Yok |
| `crates/lumen-host` | 7.322 | — | Yok |
| `crates/lumen-repl` | 362 | — | Yok (komut satırı almaç yok) |
| `crates/lumen-typescript` | 619 | — | Yok |
| `crates/lumen-wasm` | 75 | — | Yok (Blood WASM hedefi ayrı iş) |
| `crates/lumen-difftest` | 576 | — | Yok |
| `crates/test262-runner` | 1.304 | — | Yok |

## Bu dilimde çalışanlar

CLI üzerinden ve 14 Blood testiyle doğrulanan davranışlar:

- aritmetik, karşılaştırma, mantıksal ve bit operatörleri; şablon metinleri
- fonksiyonlar, kapanışlar, ok fonksiyonlar, `arguments`, özyineleme
- yapıcı fonksiyonlar, `.prototype`, `instanceof`, `call`/`apply`
- döngüler, `switch` fallthrough, `break`/`continue`, `for..of`, `for..in`
- `try/catch/finally`, `throw`, hata nesneleri
- `Math`, `JSON`, `Object`, `Array`, `String`, `Number`, `Boolean` temel API'leri
- metin ve dizi metodları (yukarıdaki README listesi)
- sözdizimi ve çalışma zamanı hatalarının CLI'da düzgün raporlanması

## Sonraki adımlar (öncelik sırasıyla)

1. **Eksik dil yüzeyi:** `class`/`extends`/`super`, destructuring, yayma,
   varsayılan parametreler, `let` blok kapsamı ve TDZ, getter/setter, etiketli
   şablonlar, `switch` dışı etiketler.
2. **Standart kütüphane:** `RegExp`, `Map`/`Set`/`WeakMap`, `Symbol`, `BigInt`,
   `Promise`, `Proxy`/`Reflect`, typed array'ler, `Array.prototype` gerçek
   prototip nesneleri, `bind`, `eval`, kalan `Number`/`String`/`Math` metodları.
3. **Modüller:** ES modülleri (statik/dinamik `import`), CommonJS `require`.
4. **Lumen mimarisi:** bytecode derleyici + yığın VM, ardından ARM64/x86-64 JIT.
5. **Çalışma zamanı:** event loop, zamanlayıcılar, `fs`, `node:*` uyumu, Web
   platform API'leri, TLS, REPL.
6. **Intl/Temporal:** CLDR veri tabloları ve ECMA-402/402 takvimi.
7. **Uyum testi:** `test262-runner` eşdeğeri ve `lumen-difftest` gibi katman
   fark testleri.

## Bilinen davranış farkları

- `let`/`const` blok kapsamı yerine fonksiyon kapsamı gibi davranır (blok içi
  `let` bloğun ötesinde görülebilir).
- `delete` dizi öğesinde delik bırakmaz; öğeyi `undefined` yapar (`in` true kalır).
- Döngü gövdesindeki `let` değişkeni yineleme başına yeni kapanış üretmez.
- `Math.random` sabit tohumlu LCG'dir (deterministik).
- `new String/Number/Boolean` sarmalayıcı nesne yerine ilkel değer döndürür.
- `String.prototype.replace` regex desteği yoktur; düz metin arar.
- Sayı biçimleme 1e15–1e21 aralığında Lumen/JS'den farklı üs yazımı üretebilir.
- `console.log` çıktısı çalışma sonunda toplu yazılır, akışlı değildir.
