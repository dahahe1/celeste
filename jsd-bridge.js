/*
 * jsDelivr bridge.
 *
 * jsDelivr serves a GitHub repo only while one commit holds at most 50 MB, and
 * only files under 20 MB. jsd_mirror.py therefore spreads a game over several
 * orphan commits ("shards") and splits big files into numbered pieces. This
 * script runs first on every page of the game and maps each request for a
 * file of the original folder layout to the shard that really holds it:
 * fetch, XMLHttpRequest, media/script/image src, workers and page navigation.
 *
 * The page is loaded with <base href> pointing at the home shard, so every
 * relative URL of the game resolves to <prefix>@<home>/<path>. A path that
 * the manifest lists elsewhere is sent there; a split file is downloaded
 * piece by piece and handed over as one stream.
 */
(function () {
  'use strict';
  if (window.__jsdBridge) return;

  var M = {"refs":[null,"f0c9aeec610cf75c3afae59ee0012526c5088097","3150472fdba21cd793f224dee019bef8309550be","23efd05134fb6003a9172475967adfdb9a0ca134","8fca40721321c0c5dad93bbb5e90e09e2830112c","f8d442e40b648850f5f4a206aabba22509c4c1c4","d6430970990231e69f9df39dde1ccf5b36e8d1cd","b981e4e0eacc92f9aff8bb994647e81b7a361c08","f5b7f53b9993eefc2a020d6e88a089987c49c27a","791ecb007751d82ae60e0b7aa85f9a35225e0b31","43508207684e4e9405bc19a6d3bd2ce88478a871","be81887206491f201c0bdc92a56767e888fab054","05fc729f0364ef1ad464e16a24c8a7586e3681c1","653ccd63e92b978df56e8de101c0a42dbaa22254","408c50a40117309821aed45fcc91446aeed71856","ce63a5e7c5e2589279033a9700ae93165b06953f","dd78eae0a31a82a3e05c1ff895857e2dec21d287","fc454b7230133682849335d67f6922013210994b","d07708013aabb08af66a0bbd1390250fd917603c"],"files":{"_framework/FNA.wasm":1,"_framework/Microsoft.CSharp.wasm":1,"_framework/Microsoft.VisualBasic.Core.wasm":1,"_framework/Microsoft.VisualBasic.wasm":1,"_framework/Microsoft.Win32.Primitives.wasm":1,"_framework/Microsoft.Win32.Registry.wasm":1,"_framework/System.AppContext.wasm":1,"_framework/System.Buffers.wasm":1,"_framework/System.Collections.Concurrent.wasm":1,"_framework/System.Collections.Immutable.wasm":1,"_framework/System.Collections.NonGeneric.wasm":1,"_framework/System.Collections.Specialized.wasm":1,"_framework/System.Collections.wasm":1,"_framework/System.ComponentModel.Annotations.wasm":1,"_framework/System.ComponentModel.DataAnnotations.wasm":1,"_framework/System.ComponentModel.EventBasedAsync.wasm":1,"_framework/System.ComponentModel.Primitives.wasm":1,"_framework/System.ComponentModel.TypeConverter.wasm":1,"_framework/System.ComponentModel.wasm":1,"_framework/System.Configuration.wasm":1,"_framework/System.Console.wasm":1,"_framework/System.Core.wasm":1,"_framework/System.Data.Common.wasm":1,"_framework/System.Data.DataSetExtensions.wasm":1,"_framework/System.Data.wasm":1,"_framework/System.Diagnostics.Contracts.wasm":1,"_framework/System.Diagnostics.Debug.wasm":1,"_framework/System.Diagnostics.DiagnosticSource.wasm":1,"_framework/System.Diagnostics.FileVersionInfo.wasm":1,"_framework/System.Diagnostics.Process.wasm":1,"_framework/System.Diagnostics.StackTrace.wasm":1,"_framework/System.Diagnostics.TextWriterTraceListener.wasm":1,"_framework/System.Diagnostics.Tools.wasm":1,"_framework/System.Diagnostics.TraceSource.wasm":1,"_framework/System.Diagnostics.Tracing.wasm":1,"_framework/System.Drawing.Primitives.wasm":1,"_framework/System.Drawing.wasm":1,"_framework/System.Dynamic.Runtime.wasm":1,"_framework/System.Formats.Asn1.wasm":1,"_framework/System.Formats.Tar.wasm":1,"_framework/System.Globalization.Calendars.wasm":1,"_framework/System.Globalization.Extensions.wasm":1,"_framework/System.Globalization.wasm":1,"_framework/System.IO.Compression.Brotli.wasm":1,"_framework/System.IO.Compression.FileSystem.wasm":1,"_framework/System.IO.Compression.ZipFile.wasm":1,"_framework/System.IO.Compression.wasm":1,"_framework/System.IO.FileSystem.AccessControl.wasm":1,"_framework/System.IO.FileSystem.DriveInfo.wasm":1,"_framework/System.IO.FileSystem.Primitives.wasm":1,"_framework/System.IO.FileSystem.Watcher.wasm":1,"_framework/System.IO.FileSystem.wasm":1,"_framework/System.IO.IsolatedStorage.wasm":1,"_framework/System.IO.MemoryMappedFiles.wasm":1,"_framework/System.IO.Pipes.AccessControl.wasm":1,"_framework/System.IO.Pipes.wasm":1,"_framework/System.IO.UnmanagedMemoryStream.wasm":1,"_framework/System.IO.wasm":1,"_framework/System.Linq.Expressions.wasm":1,"_framework/System.Linq.Parallel.wasm":1,"_framework/System.Linq.Queryable.wasm":1,"_framework/System.Linq.wasm":1,"_framework/System.Memory.wasm":1,"_framework/System.Net.Http.Json.wasm":1,"_framework/System.Net.Http.wasm":1,"_framework/System.Net.HttpListener.wasm":1,"_framework/System.Net.Mail.wasm":1,"_framework/System.Net.NameResolution.wasm":1,"_framework/System.Net.NetworkInformation.wasm":1,"_framework/System.Net.Ping.wasm":1,"_framework/System.Net.Primitives.wasm":1,"_framework/System.Net.Quic.wasm":1,"_framework/System.Net.Requests.wasm":1,"_framework/System.Net.Security.wasm":1,"_framework/System.Net.ServicePoint.wasm":1,"_framework/System.Net.Sockets.wasm":1,"_framework/System.Net.WebClient.wasm":1,"_framework/System.Net.WebHeaderCollection.wasm":1,"_framework/System.Net.WebProxy.wasm":1,"_framework/System.Net.WebSockets.Client.wasm":1,"_framework/System.Net.WebSockets.wasm":1,"_framework/System.Net.wasm":1,"_framework/System.Numerics.Vectors.wasm":1,"_framework/System.Numerics.wasm":1,"_framework/System.ObjectModel.wasm":1,"_framework/System.Private.CoreLib.wasm":1,"_framework/System.Private.DataContractSerialization.wasm":1,"_framework/System.Private.Uri.wasm":1,"_framework/System.Private.Xml.Linq.wasm":1,"_framework/System.Private.Xml.wasm":1,"_framework/System.Reflection.DispatchProxy.wasm":1,"_framework/System.Reflection.Emit.ILGeneration.wasm":1,"_framework/System.Reflection.Emit.Lightweight.wasm":1,"_framework/System.Reflection.Emit.wasm":1,"_framework/System.Reflection.Extensions.wasm":1,"_framework/System.Reflection.Metadata.wasm":1,"_framework/System.Reflection.Primitives.wasm":1,"_framework/System.Reflection.TypeExtensions.wasm":1,"_framework/System.Reflection.wasm":1,"_framework/System.Resources.Reader.wasm":1,"_framework/System.Resources.ResourceManager.wasm":1,"_framework/System.Resources.Writer.wasm":1,"_framework/System.Runtime.CompilerServices.Unsafe.wasm":1,"_framework/System.Runtime.CompilerServices.VisualC.wasm":1,"_framework/System.Runtime.Extensions.wasm":1,"_framework/System.Runtime.Handles.wasm":1,"_framework/System.Runtime.InteropServices.JavaScript.wasm":1,"_framework/System.Runtime.InteropServices.RuntimeInformation.wasm":1,"_framework/System.Runtime.InteropServices.wasm":1,"_framework/System.Runtime.Intrinsics.wasm":1,"_framework/System.Runtime.Loader.wasm":1,"_framework/System.Runtime.Numerics.wasm":1,"_framework/System.Runtime.Serialization.Formatters.wasm":1,"_framework/System.Runtime.Serialization.Json.wasm":1,"_framework/System.Runtime.Serialization.Primitives.wasm":1,"_framework/System.Runtime.Serialization.Xml.wasm":1,"_framework/System.Runtime.Serialization.wasm":1,"_framework/System.Runtime.wasm":1,"_framework/System.Security.AccessControl.wasm":1,"_framework/System.Security.Claims.wasm":1,"_framework/System.Security.Cryptography.Algorithms.wasm":1,"_framework/System.Security.Cryptography.Cng.wasm":1,"_framework/System.Security.Cryptography.Csp.wasm":1,"_framework/System.Security.Cryptography.Encoding.wasm":1,"_framework/System.Security.Cryptography.OpenSsl.wasm":1,"_framework/System.Security.Cryptography.Primitives.wasm":1,"_framework/System.Security.Cryptography.X509Certificates.wasm":1,"_framework/System.Security.Cryptography.wasm":1,"_framework/System.Security.Principal.Windows.wasm":1,"_framework/System.Security.Principal.wasm":1,"_framework/System.Security.SecureString.wasm":1,"_framework/System.Security.wasm":1,"_framework/System.ServiceModel.Web.wasm":1,"_framework/System.ServiceProcess.wasm":1,"_framework/System.Text.Encoding.CodePages.wasm":1,"_framework/System.Text.Encoding.Extensions.wasm":1,"_framework/System.Text.Encoding.wasm":1,"_framework/System.Text.Encodings.Web.wasm":1,"_framework/System.Text.Json.wasm":1,"_framework/System.Text.RegularExpressions.wasm":1,"_framework/System.Threading.Channels.wasm":1,"_framework/System.Threading.Overlapped.wasm":1,"_framework/System.Threading.Tasks.Dataflow.wasm":1,"_framework/System.Threading.Tasks.Extensions.wasm":1,"_framework/System.Threading.Tasks.Parallel.wasm":1,"_framework/System.Threading.Tasks.wasm":1,"_framework/System.Threading.Thread.wasm":1,"_framework/System.Threading.ThreadPool.wasm":1,"_framework/System.Threading.Timer.wasm":1,"_framework/System.Threading.wasm":1,"_framework/System.Transactions.Local.wasm":1,"_framework/System.Transactions.wasm":1,"_framework/System.ValueTuple.wasm":1,"_framework/System.Web.HttpUtility.wasm":1,"_framework/System.Web.wasm":1,"_framework/System.Windows.wasm":1,"_framework/System.Xml.Linq.wasm":1,"_framework/System.Xml.ReaderWriter.wasm":1,"_framework/System.Xml.Serialization.wasm":1,"_framework/System.Xml.XDocument.wasm":1,"_framework/System.Xml.XPath.XDocument.wasm":1,"_framework/System.Xml.XPath.wasm":1,"_framework/System.Xml.XmlDocument.wasm":1,"_framework/System.Xml.XmlSerializer.wasm":1,"_framework/System.Xml.wasm":1,"_framework/System.wasm":1,"_framework/WindowsBase.wasm":1,"_framework/blazor.boot.json":1,"_framework/data/data.data.part1":[[1,"_framework/data/data.data.part1~00",10433331],[1,"_framework/data/data.data.part1~01",10433331]],"_framework/data/data.data.part10":[[2,"_framework/data/data.data.part10~00",10433331],[2,"_framework/data/data.data.part10~01",10433331]],"_framework/data/data.data.part11":[[2,"_framework/data/data.data.part11~00",10433331],[2,"_framework/data/data.data.part11~01",10433331]],"_framework/data/data.data.part12":[[3,"_framework/data/data.data.part12~00",10433331],[3,"_framework/data/data.data.part12~01",10433331]],"_framework/data/data.data.part13":[[3,"_framework/data/data.data.part13~00",10433331],[3,"_framework/data/data.data.part13~01",10433331]],"_framework/data/data.data.part14":[[4,"_framework/data/data.data.part14~00",10433331],[4,"_framework/data/data.data.part14~01",10433331]],"_framework/data/data.data.part15":[[4,"_framework/data/data.data.part15~00",10433331],[4,"_framework/data/data.data.part15~01",10433331]],"_framework/data/data.data.part16":[[5,"_framework/data/data.data.part16~00",10433331],[5,"_framework/data/data.data.part16~01",10433331]],"_framework/data/data.data.part17":[[5,"_framework/data/data.data.part17~00",10433331],[5,"_framework/data/data.data.part17~01",10433331]],"_framework/data/data.data.part18":[[6,"_framework/data/data.data.part18~00",10433331],[6,"_framework/data/data.data.part18~01",10433331]],"_framework/data/data.data.part19":[[6,"_framework/data/data.data.part19~00",10433331],[6,"_framework/data/data.data.part19~01",10433331]],"_framework/data/data.data.part2":[[7,"_framework/data/data.data.part2~00",10433331],[7,"_framework/data/data.data.part2~01",10433331]],"_framework/data/data.data.part20":[[7,"_framework/data/data.data.part20~00",10433331],[7,"_framework/data/data.data.part20~01",10433331]],"_framework/data/data.data.part21":[[8,"_framework/data/data.data.part21~00",10433331],[8,"_framework/data/data.data.part21~01",10433331]],"_framework/data/data.data.part22":[[8,"_framework/data/data.data.part22~00",10433331],[8,"_framework/data/data.data.part22~01",10433331]],"_framework/data/data.data.part23":[[9,"_framework/data/data.data.part23~00",10433331],[9,"_framework/data/data.data.part23~01",10433331]],"_framework/data/data.data.part24":[[9,"_framework/data/data.data.part24~00",10433331],[9,"_framework/data/data.data.part24~01",10433331]],"_framework/data/data.data.part25":[[10,"_framework/data/data.data.part25~00",10433331],[10,"_framework/data/data.data.part25~01",10433331]],"_framework/data/data.data.part26":[[10,"_framework/data/data.data.part26~00",10433331],[10,"_framework/data/data.data.part26~01",10433331]],"_framework/data/data.data.part27":[[11,"_framework/data/data.data.part27~00",10433331],[11,"_framework/data/data.data.part27~01",10433331]],"_framework/data/data.data.part28":[[11,"_framework/data/data.data.part28~00",10433331],[11,"_framework/data/data.data.part28~01",10433331]],"_framework/data/data.data.part29":[[12,"_framework/data/data.data.part29~00",10433331],[12,"_framework/data/data.data.part29~01",10433331]],"_framework/data/data.data.part3":[[12,"_framework/data/data.data.part3~00",10433331],[12,"_framework/data/data.data.part3~01",10433331]],"_framework/data/data.data.part30":13,"_framework/data/data.data.part4":[[13,"_framework/data/data.data.part4~00",10433331],[13,"_framework/data/data.data.part4~01",10433331]],"_framework/data/data.data.part5":[[13,"_framework/data/data.data.part5~00",10433331],[14,"_framework/data/data.data.part5~01",10433331]],"_framework/data/data.data.part6":[[14,"_framework/data/data.data.part6~00",10433331],[14,"_framework/data/data.data.part6~01",10433331]],"_framework/data/data.data.part7":[[14,"_framework/data/data.data.part7~00",10433331],[15,"_framework/data/data.data.part7~01",10433331]],"_framework/data/data.data.part8":[[15,"_framework/data/data.data.part8~00",10433331],[15,"_framework/data/data.data.part8~01",10433331]],"_framework/data/data.data.part9":[[15,"_framework/data/data.data.part9~00",10433331],[16,"_framework/data/data.data.part9~01",10433331]],"_framework/dotnet.js":0,"_framework/dotnet.native.8.0.5.soyt4jx7rq.js":0,"_framework/dotnet.native.wasm.part1":[[16,"_framework/dotnet.native.wasm.part1~00",10433331],[16,"_framework/dotnet.native.wasm.part1~01",10433331]],"_framework/dotnet.native.wasm.part2":[[16,"_framework/dotnet.native.wasm.part2~00",10433331],[17,"_framework/dotnet.native.wasm.part2~01",10433331]],"_framework/dotnet.native.wasm.part3":[[17,"_framework/dotnet.native.wasm.part3~00",10433331],[17,"_framework/dotnet.native.wasm.part3~01",10433331]],"_framework/dotnet.native.wasm.part4":[[17,"_framework/dotnet.native.wasm.part4~00",10433331],[18,"_framework/dotnet.native.wasm.part4~01",10433331]],"_framework/dotnet.native.wasm.part5":18,"_framework/dotnet.runtime.8.0.5.i2d7pf5bgc.js":0,"_framework/fna-wasm.wasm":1,"_framework/icudt_hybrid.dat":1,"_framework/mscorlib.wasm":1,"_framework/netstandard.wasm":1,"assets/app.ico":1,"assets/mountain.png":1,"bundle.js":0,"cfg.js":0,"data.js":0,"index.html":0,"reademe.md":1,"styles.css":0},"gunzip":[]};

  var script = document.currentScript;
  var where = /^(.*?@)([^\/?#]+)\//.exec(script && script.src || '');
  if (!where) {
    console.error('[jsd] cannot tell which commit this page was loaded from');
    return;
  }
  var PREFIX = where[1];
  var HOME = where[2];
  // The page's own address (set by the host site). Code that resolves paths
  // against location.href or document.URL instead of <base> lands here.
  var ROOT = typeof window.__jsdRoot === 'string' ? window.__jsdRoot : null;
  // The page's folder inside the game, when the host could not put it in the
  // page's address (a site opened from a file cannot change it).
  var SUB = typeof window.__jsdSub === 'string' ? window.__jsdSub : '';
  var refs = M.refs.map(function (r) { return r || HOME; });
  var files = M.files;
  var gunzip = {};
  (M.gunzip || []).forEach(function (p) { gunzip[p] = true; });
  var own = Object.prototype.hasOwnProperty;
  var noop = function () {};

  function encodePath(p) {
    return p.split('/').map(encodeURIComponent).join('/');
  }

  function cdnUrl(shard, path) {
    return PREFIX + refs[shard] + '/' + encodePath(path);
  }

  function absolute(u) {
    try { return new URL(String(u), document.baseURI).href; } catch (e) { return null; }
  }

  // Path inside the game for a URL that points into this repo, else null.
  function gamePath(u) {
    var a = absolute(u);
    var p;
    if (!a) return null;
    if (a.indexOf(PREFIX) === 0) {
      var rest = a.slice(PREFIX.length);
      var slash = rest.indexOf('/');
      if (slash < 0) return null;
      p = rest.slice(slash + 1);
    } else if (ROOT && a.indexOf(ROOT) === 0) {
      p = SUB + a.slice(ROOT.length);
    } else {
      return null;
    }
    p = p.replace(/[?#].*$/, '');
    try { p = decodeURIComponent(p); } catch (e) {}
    if (p === '' || p.charAt(p.length - 1) === '/') p += 'index.html';
    return p;
  }

  function lookup(p) {
    return p !== null && own.call(files, p) ? files[p] : undefined;
  }

  // A single file in one shard that the browser can fetch as it is.
  function directUrl(p, e) {
    return typeof e === 'number' && !gunzip[p] ? cdnUrl(e, p) : null;
  }

  var TYPES = {
    wasm: 'application/wasm', js: 'text/javascript', mjs: 'text/javascript',
    json: 'application/json', html: 'text/html', css: 'text/css', txt: 'text/plain',
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif',
    svg: 'image/svg+xml', ico: 'image/x-icon', mp4: 'video/mp4', webm: 'video/webm',
    ogg: 'audio/ogg', mp3: 'audio/mpeg', wav: 'audio/wav', ttf: 'font/ttf', otf: 'font/otf',
    woff: 'font/woff', woff2: 'font/woff2', zip: 'application/zip'
  };

  function typeOf(p) {
    var ext = (/\.([a-z0-9]+)$/i.exec(p) || [])[1];
    return (ext && TYPES[ext.toLowerCase()]) || 'application/octet-stream';
  }

  var nativeFetch = window.fetch.bind(window);

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // jsDelivr sometimes fails the first request for a file it has not cached yet.
  function fetchPiece(url, tries) {
    return nativeFetch(url, { credentials: 'omit' }).then(function (r) {
      if (!r.ok && r.status !== 404 && tries > 1) {
        return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      }
      if (!r.ok) throw new Error('[jsd] ' + url + ': HTTP ' + r.status);
      return r;
    }, function (err) {
      if (tries > 1) return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      throw err;
    });
  }

  function piecesOf(p, e) {
    return typeof e === 'number' ? [[e, p]] : e;
  }

  // One Response for a file spread over one or more pieces. The next piece
  // starts downloading while the current one is being read.
  function joined(p, e, method, onProgress) {
    var pieces = piecesOf(p, e);
    var total = 0;
    var known = true;
    pieces.forEach(function (x) { if (typeof x[2] === 'number') total += x[2]; else known = false; });
    var headers = { 'Content-Type': typeOf(gunzip[p] ? p.replace(/\.gz$/i, '') : p) };
    if (known && !gunzip[p]) headers['Content-Length'] = String(total);
    if (method === 'HEAD') {
      return Promise.resolve(new Response(null, { status: 200, headers: headers }));
    }
    function open(i) { return fetchPiece(cdnUrl(pieces[i][0], pieces[i][1]), 3); }
    var loaded = 0;
    return open(0).then(function (first) {
      var reader = first.body.getReader();
      var nextIndex = 1;
      var next = pieces.length > 1 ? open(1) : null;
      if (next) next.catch(noop);
      var body = new ReadableStream({
        pull: function (ctl) {
          return reader.read().then(function step(chunk) {
            if (!chunk.done) {
              loaded += chunk.value.byteLength;
              if (onProgress) onProgress(loaded, known ? total : 0);
              ctl.enqueue(chunk.value);
              return;
            }
            if (nextIndex >= pieces.length) { ctl.close(); return; }
            return next.then(function (r) {
              nextIndex++;
              next = nextIndex < pieces.length ? open(nextIndex) : null;
              if (next) next.catch(noop);
              reader = r.body.getReader();
              return reader.read().then(step);
            });
          });
        },
        cancel: function (why) { return reader.cancel(why).catch(noop); }
      });
      var stream = gunzip[p] ? body.pipeThrough(new DecompressionStream('gzip')) : body;
      return new Response(stream, { status: 200, statusText: 'OK', headers: headers });
    });
  }

  var blobCache = {};
  function blobUrl(p, e, onProgress) {
    if (!blobCache[p]) {
      blobCache[p] = joined(p, e, 'GET', onProgress)
        .then(function (r) { return r.blob(); })
        .then(function (b) { return URL.createObjectURL(b); });
      blobCache[p].catch(function () { delete blobCache[p]; });
    }
    return blobCache[p];
  }

  // "bytes=a-b" of a request, or null.
  function rangeOf(input, init) {
    var h = (init && init.headers) || (input && input.headers);
    if (!h) return null;
    var v = typeof h.get === 'function' ? h.get('Range') : (h.Range || h.range);
    var m = /^bytes=(\d+)-(\d*)$/.exec(String(v || '').trim());
    return m ? [Number(m[1]), m[2] ? Number(m[2]) : Infinity] : null;
  }

  // A byte range of a split file: only the pieces it covers, each with a Range
  // request of its own (a whole piece if the server ignores Range).
  function ranged(p, e, first, last) {
    var pieces = piecesOf(p, e);
    var total = 0;
    pieces.forEach(function (x) { total += x[2]; });
    last = Math.min(last, total - 1);
    if (first > last) {
      return Promise.resolve(new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } }));
    }
    var parts = [];
    var start = 0;
    pieces.forEach(function (x) {
      var end = start + x[2] - 1;
      if (end >= first && start <= last) {
        var a = Math.max(first, start) - start, b = Math.min(last, end) - start;
        var whole = a === 0 && b === x[2] - 1;
        parts.push((whole ? fetchPiece(cdnUrl(x[0], x[1]), 3)
          : nativeFetch(cdnUrl(x[0], x[1]), { credentials: 'omit', headers: { Range: 'bytes=' + a + '-' + b } }))
          .then(function (r) {
            if (r.status !== 206 && r.status !== 200) throw new Error('[jsd] ' + x[1] + ': HTTP ' + r.status);
            return r.arrayBuffer().then(function (buf) {
              return r.status === 206 ? new Uint8Array(buf) : new Uint8Array(buf, a, b - a + 1);
            });
          }));
      }
      start = end + 1;
    });
    return Promise.all(parts).then(function (chunks) {
      var out = new Uint8Array(last - first + 1);
      var at = 0;
      chunks.forEach(function (c) { out.set(c, at); at += c.length; });
      return new Response(out, { status: 206, headers: {
        'Content-Type': typeOf(p), 'Content-Length': String(out.length),
        'Content-Range': 'bytes ' + first + '-' + last + '/' + total } });
    });
  }

  /* ---- fetch ---- */
  window.fetch = function (input, init) {
    var isRequest = typeof Request !== 'undefined' && input instanceof Request;
    var url = isRequest ? input.url : String(input);
    var method = String((init && init.method) || (isRequest && input.method) || 'GET').toUpperCase();
    var p = method === 'GET' || method === 'HEAD' ? gamePath(url) : null;
    var e = lookup(p);
    if (e === undefined) return nativeFetch(input, init);
    var range = method === 'GET' && typeof e !== 'number' && !gunzip[p] ? rangeOf(input, init) : null;
    if (range) return ranged(p, e, range[0], range[1]);
    var direct = directUrl(p, e);
    if (direct) {
      var o = {};
      for (var k in init || {}) o[k] = init[k];
      if (isRequest) {
        if (!o.headers) o.headers = input.headers;
        if (!o.signal) o.signal = input.signal;
        if (!o.cache) o.cache = input.cache;
      }
      o.method = method;
      o.mode = 'cors';
      o.credentials = 'omit';
      return nativeFetch(direct, o);
    }
    return joined(p, e, method);
  };

  /* ---- XMLHttpRequest ---- */
  var XHR = XMLHttpRequest.prototype;
  var xOpen = XHR.open, xSend = XHR.send, xHeader = XHR.setRequestHeader;

  XHR.open = function (method, url) {
    var args = Array.prototype.slice.call(arguments);
    this.__jsd = null;
    var p = /^(GET|HEAD)$/i.test(method) ? gamePath(url) : null;
    var e = lookup(p);
    if (e !== undefined) {
      var direct = directUrl(p, e);
      if (direct) args[1] = direct;
      else this.__jsd = { p: p, e: e, args: args, headers: [] };
    }
    return xOpen.apply(this, args);
  };

  XHR.setRequestHeader = function (name, value) {
    if (this.__jsd) this.__jsd.headers.push([name, value]);
    return xHeader.apply(this, arguments);
  };

  XHR.send = function (body) {
    var job = this.__jsd;
    if (!job) return xSend.apply(this, arguments);
    this.__jsd = null;
    var xhr = this;
    var fire = function (type, loaded, total) {
      try {
        xhr.dispatchEvent(new ProgressEvent(type, { lengthComputable: total > 0, loaded: loaded || 0, total: total || 0 }));
      } catch (e) {}
    };
    fire('loadstart', 0, 0);
    blobUrl(job.p, job.e, function (loaded, total) { fire('progress', loaded, total); }).then(function (u) {
      var args = job.args.slice();
      args[1] = u;
      args[2] = true;
      xOpen.apply(xhr, args);
      job.headers.forEach(function (h) { try { xHeader.call(xhr, h[0], h[1]); } catch (e) {} });
      xSend.call(xhr, body);
    }, function (err) {
      console.error(err);
      fire('error', 0, 0);
      fire('loadend', 0, 0);
    });
  };

  /* ---- src properties set from script ---- */
  function mapUrl(value, apply) {
    var p = gamePath(value);
    var e = lookup(p);
    if (e === undefined) return apply(value);
    var direct = directUrl(p, e);
    if (direct) return apply(direct);
    blobUrl(p, e).then(apply, function (err) { console.error(err); apply(value); });
  }

  function hookSrc(proto) {
    var d = proto && Object.getOwnPropertyDescriptor(proto, 'src');
    if (!d || !d.set) return;
    Object.defineProperty(proto, 'src', {
      configurable: true,
      enumerable: d.enumerable,
      get: d.get,
      set: function (v) {
        var el = this;
        mapUrl(v, function (u) { d.set.call(el, u); });
      }
    });
  }

  [window.HTMLMediaElement, window.HTMLSourceElement, window.HTMLScriptElement, window.HTMLImageElement]
    .forEach(function (C) { if (C) hookSrc(C.prototype); });

  var setAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (String(name).toLowerCase() === 'src' &&
        (this instanceof HTMLMediaElement || this instanceof HTMLSourceElement ||
         this instanceof HTMLScriptElement || this instanceof HTMLImageElement)) {
      this.src = value;
      return;
    }
    return setAttr.apply(this, arguments);
  };

  /* ---- workers: a worker script on another origin has to start from a blob ---- */
  if (window.Worker) {
    var NativeWorker = window.Worker;
    var Bridged = function (url, options) {
      var p = gamePath(url);
      if (p === null) return new NativeWorker(url, options);
      var e = lookup(p);
      var target = (e !== undefined && directUrl(p, e)) || absolute(url);
      var code = options && options.type === 'module'
        ? 'import ' + JSON.stringify(target) + ';'
        : 'importScripts(' + JSON.stringify(target) + ');';
      return new NativeWorker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })), options);
    };
    Bridged.prototype = NativeWorker.prototype;
    window.Worker = Bridged;
  }

  /* ---- page navigation ---- */
  // The page itself lives on the host site, not on jsDelivr (which serves HTML
  // as plain text), so a link to another page of the game has to be loaded by
  // the bridge. The site provides __jsdOpen for that; on its own the bridge
  // rewrites the current document.
  var current = window.__jsdPage || absolute('index.html');

  function withBase(html, pageUrl) {
    var tag = '<base href="' + pageUrl.replace(/[^\/]*$/, '').replace(/"/g, '&quot;') + '">';
    return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function (m) { return m + tag; }) : tag + html;
  }

  // Any URL of a game page -> the same page on the home commit.
  function pageUrl(url) {
    var p = gamePath(url);
    var u = new URL(absolute(url));
    return PREFIX + HOME + '/' + encodePath(p) + u.search + u.hash;
  }

  function openPage(url) {
    url = pageUrl(url);
    var host = null;
    try { host = window.parent !== window && window.parent.__jsdOpen; } catch (e) {}
    if (typeof host === 'function') { host(window, url); return; }
    var u = new URL(url);
    var page = u.href.replace(/[?#].*$/, '');
    window.fetch(page).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (html) {
      try {
        history.replaceState(null, '', new URL(u.search + u.hash, location.href).href);
      } catch (e) {}
      window.__jsdPage = url;
      current = url;
      document.open();
      document.write(withBase(html, page));
      document.close();
    }).catch(function (err) { console.error('[jsd] could not open ' + url, err); });
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    var raw = a.getAttribute('href');
    if (raw.charAt(0) === '#') {
      // With <base> pointing elsewhere, "#x" would leave the page.
      ev.preventDefault();
      location.hash = raw;
      return;
    }
    if (gamePath(a.href) === null) return;
    ev.preventDefault();
    openPage(a.href);
  }, true);

  if (window.navigation && window.navigation.addEventListener) {
    window.navigation.addEventListener('navigate', function (ev) {
      if (!ev.cancelable || ev.defaultPrevented || ev.hashChange || ev.downloadRequest) return;
      if (ev.navigationType === 'traverse') return;
      if (ev.destination && ev.destination.sameDocument) return;
      if (ev.navigationType === 'reload') {
        ev.preventDefault();
        openPage(current);
        return;
      }
      var url = ev.destination && ev.destination.url;
      if (!url || gamePath(url) === null) return;
      ev.preventDefault();
      openPage(url);
    });
  }

  window.__jsdBridge = {
    prefix: PREFIX,
    home: HOME,
    path: gamePath,
    url: function (u) {
      var p = gamePath(u), e = lookup(p);
      return e === undefined ? u : directUrl(p, e);
    },
    open: openPage
  };
})();
