var Be=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $e=function(t){let e=[],n=0;for(let r=0;r<t.length;r++){let i=t.charCodeAt(r);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Lt=function(t){let e=[],n=0,r=0;for(;n<t.length;){let i=t[n++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let o=t[n++];e[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=t[n++],s=t[n++],c=t[n++],a=((i&7)<<18|(o&63)<<12|(s&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(a>>10)),e[r++]=String.fromCharCode(56320+(a&1023))}else{let o=t[n++],s=t[n++];e[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|s&63)}}return e.join("")},H={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();let n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<t.length;i+=3){let o=t[i],s=i+1<t.length,c=s?t[i+1]:0,a=i+2<t.length,u=a?t[i+2]:0,p=o>>2,f=(o&3)<<4|c>>4,h=(c&15)<<2|u>>6,b=u&63;a||(b=64,s||(h=64)),r.push(n[p],n[f],n[h],n[b])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray($e(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Lt(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();let n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<t.length;){let o=n[t.charAt(i++)],c=i<t.length?n[t.charAt(i)]:0;++i;let u=i<t.length?n[t.charAt(i)]:64;++i;let f=i<t.length?n[t.charAt(i)]:64;if(++i,o==null||c==null||u==null||f==null)throw new te;let h=o<<2|c>>4;if(r.push(h),u!==64){let b=c<<4&240|u>>2;if(r.push(b),f!==64){let x=u<<6&192|f;r.push(x)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}},te=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Bt=function(t){let e=$e(t);return H.encodeByteArray(e,!0)},ne=function(t){return Bt(t).replace(/\./g,"")},He=function(t){try{return H.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function re(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nt=()=>re().__FIREBASE_DEFAULTS__,Mt=()=>{if(typeof process>"u"||typeof process.env>"u")return;let t=process.env.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},$t=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Ht=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Ne=new Set;function ee(t){Ne.has(t)||(Ne.add(t),console.warn(`[@firebase/util] ${t}`))}function Ft(t){if(typeof t!="string")return!1;let e=Ht.exec(t);if(!e)return!1;let n=Number(e[1]);return n>=1&&n<=65535}function zt(t){if(!t||typeof t!="object"||Array.isArray(t))return;let e=t;if("forceEnvironment"in e&&(ee("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){let n=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!n||!$t.test(n))ee(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${n||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(let r of Object.keys(e.emulatorHosts)){let i=e.emulatorHosts[r];Ft(i)||(ee(`Ignoring \`emulatorHosts.${r}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(i)}' is not a loopback host, so '${r}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[r])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}var Ut=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=t&&He(t[1]);return e?zt(JSON.parse(e)):void 0},Wt=()=>{try{return Be()||Nt()||Mt()||Ut()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}};var ie=()=>Wt()?.config;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var k=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fe(){let t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function P(){try{return typeof indexedDB=="object"}catch{return!1}}function ze(){return new Promise((t,e)=>{try{let n=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jt="FirebaseError",_=class t extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=jt,Object.setPrototypeOf(this,t.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,v.prototype.create)}},v=class{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){let r=n[0]||{},i=`${this.service}/${e}`,o=this.errors[e],s=o?Vt(o,r):"Error",c=`${this.serviceName}: ${s} (${i}).`;return new _(i,c,r)}};function Vt(t,e){try{let n=0,r="";for(;n<t.length;){let i=t.indexOf("{$",n);if(i===-1){r+=t.substring(n);break}let o=t.indexOf("}",i+2);if(o===-1){r+=t.substring(n);break}let s=t.substring(i+2,o),c=e[s];r+=t.substring(n,i)+(c!=null?String(c):`<${s}?>`),n=o+1}return r}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function F(t,e){if(t===e)return!0;let n=Object.keys(t),r=Object.keys(e);for(let i of n){if(!r.includes(i))return!1;let o=t[i],s=e[i];if(Me(o)&&Me(s)){if(!F(o,s))return!1}else if(o!==s)return!1}for(let i of r)if(!n.includes(i))return!1;return!0}function Me(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qt=1e3,Kt=2,Gt=14400*1e3,Jt=.5;function Ue(t,e=qt,n=Kt){let r=e*Math.pow(n,t),i=Math.round(Jt*r*(Math.random()-.5)*2);return Math.min(Gt,r+i)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function We(t){return t&&t._delegate?t._delegate:t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var E=class{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var S="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var oe=class{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){let r=new k;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){let n=this.normalizeInstanceIdentifier(e?.identifier),r=e?.optional??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Yt(e))try{this.getOrInitializeService({instanceIdentifier:S})}catch{}for(let[n,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(n);try{let o=this.getOrInitializeService({instanceIdentifier:i});r.resolve(o)}catch{}}}}clearInstance(e=S){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=S){return this.instances.has(e)}getOptions(e=S){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(let[o,s]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(o);r===c&&s.resolve(i)}return i}onInit(e,n){let r=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(r)??new Set;i.add(e),this.onInitCallbacks.set(r,i);let o=this.instances.get(r);return o&&e(o,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){let r=this.onInitCallbacks.get(n);if(r)for(let i of r)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Xt(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=S){return this.component?this.component.multipleInstances?e:S:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Xt(t){return t===S?void 0:t}function Yt(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var z=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let n=new oe(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var je;(function(t){t.LAZY="LAZY",t.EAGER="EAGER",t.EXPLICIT="EXPLICIT"})(je||(je={}));var Ve;(function(t){t.PUBLIC="PUBLIC",t.PRIVATE="PRIVATE",t.VERSION="VERSION"})(Ve||(Ve={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zt=[],d;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(d||(d={}));var Qt={debug:d.DEBUG,verbose:d.VERBOSE,info:d.INFO,warn:d.WARN,error:d.ERROR,silent:d.SILENT},en=d.INFO,tn={[d.DEBUG]:"log",[d.VERBOSE]:"log",[d.INFO]:"info",[d.WARN]:"warn",[d.ERROR]:"error"},nn=(t,e,...n)=>{if(e<t.logLevel)return;let r=new Date().toISOString(),i=tn[e];if(i)console[i](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},R=class{constructor(e){this.name=e,this._logLevel=en,this._logHandler=nn,this._userLogHandler=null,Zt.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in d))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Qt[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,d.DEBUG,...e),this._logHandler(this,d.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,d.VERBOSE,...e),this._logHandler(this,d.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,d.INFO,...e),this._logHandler(this,d.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,d.WARN,...e),this._logHandler(this,d.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,d.ERROR,...e),this._logHandler(this,d.ERROR,...e)}};var rn=(t,e)=>e.some(n=>t instanceof n),qe,Ke;function on(){return qe||(qe=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function sn(){return Ke||(Ke=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Ge=new WeakMap,ae=new WeakMap,Je=new WeakMap,se=new WeakMap,ue=new WeakMap;function an(t){let e=new Promise((n,r)=>{let i=()=>{t.removeEventListener("success",o),t.removeEventListener("error",s)},o=()=>{n(w(t.result)),i()},s=()=>{r(t.error),i()};t.addEventListener("success",o),t.addEventListener("error",s)});return e.then(n=>{n instanceof IDBCursor&&Ge.set(n,t)}).catch(()=>{}),ue.set(e,t),e}function cn(t){if(ae.has(t))return;let e=new Promise((n,r)=>{let i=()=>{t.removeEventListener("complete",o),t.removeEventListener("error",s),t.removeEventListener("abort",s)},o=()=>{n(),i()},s=()=>{r(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",o),t.addEventListener("error",s),t.addEventListener("abort",s)});ae.set(t,e)}var ce={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return ae.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Je.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return w(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Xe(t){ce=t(ce)}function un(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){let r=t.call(U(this),e,...n);return Je.set(r,e.sort?e.sort():[e]),w(r)}:sn().includes(t)?function(...e){return t.apply(U(this),e),w(Ge.get(this))}:function(...e){return w(t.apply(U(this),e))}}function ln(t){return typeof t=="function"?un(t):(t instanceof IDBTransaction&&cn(t),rn(t,on())?new Proxy(t,ce):t)}function w(t){if(t instanceof IDBRequest)return an(t);if(se.has(t))return se.get(t);let e=ln(t);return e!==t&&(se.set(t,e),ue.set(e,t)),e}var U=t=>ue.get(t);function Ze(t,e,{blocked:n,upgrade:r,blocking:i,terminated:o}={}){let s=indexedDB.open(t,e),c=w(s);return r&&s.addEventListener("upgradeneeded",a=>{r(w(s.result),a.oldVersion,a.newVersion,w(s.transaction),a)}),n&&s.addEventListener("blocked",a=>n(a.oldVersion,a.newVersion,a)),c.then(a=>{o&&a.addEventListener("close",()=>o()),i&&a.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),c}var fn=["get","getKey","getAll","getAllKeys","count"],dn=["put","add","delete","clear"],le=new Map;function Ye(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(le.get(e))return le.get(e);let n=e.replace(/FromIndex$/,""),r=e!==n,i=dn.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||fn.includes(n)))return;let o=async function(s,...c){let a=this.transaction(s,i?"readwrite":"readonly"),u=a.store;return r&&(u=u.index(c.shift())),(await Promise.all([u[n](...c),i&&a.done]))[0]};return le.set(e,o),o}Xe(t=>({...t,get:(e,n,r)=>Ye(e,n)||t.get(e,n,r),has:(e,n)=>!!Ye(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var de=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(hn(n)){let r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}};function hn(t){return t.getComponent()?.type==="VERSION"}var he="@firebase/app",Qe="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var y=new R("@firebase/app"),pn="@firebase/app-compat",gn="@firebase/analytics-compat",mn="@firebase/analytics",bn="@firebase/app-check-compat",En="@firebase/app-check",wn="@firebase/auth",yn="@firebase/auth-compat",_n="@firebase/crashlytics",An="@firebase/database",Tn="@firebase/data-connect",kn="@firebase/database-compat",Cn="@firebase/functions",vn="@firebase/functions-compat",Sn="@firebase/installations",In="@firebase/installations-compat",Dn="@firebase/messaging",Rn="@firebase/messaging-compat",On="@firebase/performance",xn="@firebase/performance-compat",Pn="@firebase/remote-config",Ln="@firebase/remote-config-compat",Bn="@firebase/storage",Nn="@firebase/storage-compat",Mn="@firebase/firestore",$n="@firebase/ai",Hn="@firebase/firestore-compat",Fn="firebase";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pe="[DEFAULT]",zn={[he]:"fire-core",[pn]:"fire-core-compat",[mn]:"fire-analytics",[gn]:"fire-analytics-compat",[En]:"fire-app-check",[bn]:"fire-app-check-compat",[wn]:"fire-auth",[yn]:"fire-auth-compat",[_n]:"fire-cls",[An]:"fire-rtdb",[Tn]:"fire-data-connect",[kn]:"fire-rtdb-compat",[Cn]:"fire-fn",[vn]:"fire-fn-compat",[Sn]:"fire-iid",[In]:"fire-iid-compat",[Dn]:"fire-fcm",[Rn]:"fire-fcm-compat",[On]:"fire-perf",[xn]:"fire-perf-compat",[Pn]:"fire-rc",[Ln]:"fire-rc-compat",[Bn]:"fire-gcs",[Nn]:"fire-gcs-compat",[Mn]:"fire-fst",[Hn]:"fire-fst-compat",[$n]:"fire-vertex","fire-js":"fire-js",[Fn]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var j=new Map,Un=new Map,ge=new Map;function et(t,e){try{t.container.addComponent(e)}catch(n){y.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function O(t){let e=t.name;if(ge.has(e))return y.debug(`There were multiple attempts to register component ${e}.`),!1;ge.set(e,t);for(let n of j.values())et(n,t);for(let n of Un.values())et(n,t);return!0}function ye(t,e){let n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wn={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},A=new v("app","Firebase",Wn);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var me=class{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new E("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw A.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function it(t,e={}){let n=t;typeof e!="object"&&(e={name:e});let r={name:pe,automaticDataCollectionEnabled:!0,...e},i=r.name;if(typeof i!="string"||!i)throw A.create("bad-app-name",{appName:String(i)});if(n||(n=ie()),!n)throw A.create("no-options");let o=j.get(i);if(o)if(F(n,o.options)){if(F(r,o.config))return o;throw A.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(o.config),newValue:JSON.stringify(r)})}else throw A.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(o.options),newValue:JSON.stringify(n)});let s=new z(i);for(let a of ge.values())s.addComponent(a);let c=new me(n,r,s);return j.set(i,c),c}function ot(t=pe){let e=j.get(t);if(!e&&t===pe&&ie())return it();if(!e)throw A.create("no-app",{appName:t});return e}function I(t,e,n){let r=zn[t]??t;n&&(r+=`-${n}`);let i=r.match(/\s|\//),o=e.match(/\s|\//);if(i||o){let s=[`Unable to register library "${r}" with version "${e}":`];i&&s.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&s.push("and"),o&&s.push(`version name "${e}" contains illegal characters (whitespace or "/")`),y.warn(s.join(" "));return}O(new E(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var jn="firebase-heartbeat-database",Vn=1,L="firebase-heartbeat-store",fe=null;function st(){return fe||(fe=Ze(jn,Vn,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(L)}catch(n){console.warn(n)}}}}).catch(t=>{throw A.create("idb-open",{originalErrorMessage:t.message})})),fe}async function qn(t){try{let n=(await st()).transaction(L),r=await n.objectStore(L).get(at(t));return await n.done,r}catch(e){if(e instanceof _)y.warn(e.message);else{let n=A.create("idb-get",{originalErrorMessage:e?.message});y.warn(n.message)}}}async function tt(t,e){try{let r=(await st()).transaction(L,"readwrite");await r.objectStore(L).put(e,at(t)),await r.done}catch(n){if(n instanceof _)y.warn(n.message);else{let r=A.create("idb-set",{originalErrorMessage:n?.message});y.warn(r.message)}}}function at(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Kn=1024,Gn=30,be=class{constructor(e){this.container=e,this._heartbeatsCache=null;let n=this.container.getProvider("app").getImmediate();this._storage=new Ee(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){try{let n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=nt();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(i=>i.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:n}),this._heartbeatsCache.heartbeats.length>Gn){let i=Xn(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){y.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=nt(),{heartbeatsToSend:n,unsentEntries:r}=Jn(this._heartbeatsCache.heartbeats),i=ne(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=e,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return y.warn(e),""}}};function nt(){return new Date().toISOString().substring(0,10)}function Jn(t,e=Kn){let n=[],r=t.slice();for(let i of t){let o=n.find(s=>s.agent===i.agent);if(o){if(o.dates.push(i.date),rt(n)>e){o.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),rt(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}var Ee=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return P()?ze().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let n=await qn(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return tt(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){let r=await this.read();return tt(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function rt(t){return ne(JSON.stringify({version:2,heartbeats:t})).length}function Xn(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yn(t){O(new E("platform-logger",e=>new de(e),"PRIVATE")),O(new E("heartbeat",e=>new be(e),"PRIVATE")),I(he,Qe,t),I(he,Qe,"esm2020"),I("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var we="firebase-js-sdk-policy",Zn=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],W,ct=!1;function ut(t){if(!Zn.some(n=>t.startsWith(n)&&(t.length===n.length||t.charAt(n.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${t}`);return t}function Qn(){if(W===void 0){W=null;let t=typeof window<"u"?window.trustedTypes:void 0;if(t?.createPolicy)try{W=t.createPolicy(we,{createScriptURL:ut})}catch{ct=!0}}return W}function lt(t,e){ut(e);let n=Qn();if(n){t.src=n.createScriptURL(e);return}try{t.src=e}catch(r){throw ct&&y.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${we}" Trusted Types policy. To fix this, add "${we}" to the trusted-types directive of the page's Content-Security-Policy.`),r}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Yn("");var er="firebase",tr="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */I(er,tr,"app");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ae=new Map,bt={activated:!1,tokenObservers:[]},nr={initialized:!1,enabled:!1};function l(t){return Ae.get(t)||{...bt}}function rr(t,e){return Ae.set(t,e),Ae.get(t)}function J(){return nr}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Et="https://content-firebaseappcheck.googleapis.com/v1";var ir="exchangeRecaptchaEnterpriseToken",or="exchangeDebugToken",ft={RETRIAL_MIN_WAIT:30*1e3,RETRIAL_MAX_WAIT:960*1e3},wt=60*1e3,sr=1440*60*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Te=class{constructor(e,n,r,i,o){if(this.operation=e,this.retryPolicy=n,this.getWaitDuration=r,this.lowerBound=i,this.upperBound=o,this.generation=0,this.running=!1,this.timeoutId=null,this.dueAt=null,this.nextErrorWaitInterval=i,i>o)throw new Error("Proactive refresh lower bound greater than upper bound!")}start(){this.stop(),this.nextErrorWaitInterval=this.lowerBound,this.running=!0,this.schedule(!0,this.generation)}stop(){this.running=!1,this.generation++,this.timeoutId!==null&&(clearTimeout(this.timeoutId),this.timeoutId=null),this.dueAt=null}isRunning(){return this.running}reschedule(){!this.running||this.timeoutId===null||(clearTimeout(this.timeoutId),this.timeoutId=null,this.dueAt=null,this.schedule(!0,this.generation))}syncTimer(e){if(!this.running||this.timeoutId===null||this.dueAt===null)return;e!==void 0&&e>this.dueAt&&(this.dueAt=e),clearTimeout(this.timeoutId);let n=this.dueAt-Date.now();if(n<=0){this.timeoutId=null,this.dueAt=null,this.run(this.generation);return}let r=this.generation;this.timeoutId=setTimeout(()=>{this.timeoutId=null,this.dueAt=null,this.run(r)},n)}isCurrentRun(e){return this.running&&e===this.generation}schedule(e,n){if(!this.isCurrentRun(n))return;let r=this.getNextRun(e);this.isCurrentRun(n)&&(this.dueAt=Date.now()+r,this.timeoutId=setTimeout(()=>{this.timeoutId=null,this.dueAt=null,this.run(n)},r))}async run(e){if(this.isCurrentRun(e))try{await this.operation(()=>this.isCurrentRun(e)),this.schedule(!0,e)}catch(n){if(!this.isCurrentRun(e))return;this.retryPolicy(n)?this.schedule(!1,e):e===this.generation&&this.stop()}}getNextRun(e){if(e)return this.nextErrorWaitInterval=this.lowerBound,this.getWaitDuration();{let n=this.nextErrorWaitInterval;return this.nextErrorWaitInterval*=2,this.nextErrorWaitInterval>this.upperBound&&(this.nextErrorWaitInterval=this.upperBound),Math.max(n,this.getWaitDuration(n))}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ar={"already-initialized":"You have already called initializeAppCheck() for FirebaseApp {$appName} with different options. To avoid this error, call initializeAppCheck() with the same options as when it was originally called. This will return the already initialized instance.","use-before-activation":"App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. Call initializeAppCheck() before instantiating other Firebase services.","fetch-network-error":"Fetch failed to connect to a network. Check Internet connection. Original error: {$originalErrorMessage}.","fetch-parse-error":"Fetch client could not parse response. Original error: {$originalErrorMessage}.","fetch-status-error":"Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.","storage-open":"Error thrown when opening storage. Original error: {$originalErrorMessage}.","storage-get":"Error thrown when reading from storage. Original error: {$originalErrorMessage}.","storage-set":"Error thrown when writing to storage. Original error: {$originalErrorMessage}.","recaptcha-error":"ReCAPTCHA error.","initial-throttle":"{$httpStatus} error. Attempts allowed again after {$time}",throttled:"Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}","exchange-timeout":"Timed out after {$timeoutMillis} ms waiting for an App Check token.","app-deleted":"This App Check instance was deleted with deleteApp()."},g=new v("appCheck","AppCheck",ar);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ke(t=!1){let e=t?self.grecaptcha?.enterprise:self.grecaptcha;return typeof e?.ready=="function"?e:void 0}function K(t){return typeof t?.render=="function"&&typeof t?.execute=="function"}function Ie(t){if(!l(t).activated)throw g.create("use-before-activation",{appName:t.name})}function N(){return g.create("exchange-timeout",{timeoutMillis:wt})}function B(t){if(t?.aborted)throw N()}function X(){return{document:typeof document<"u"?document:void 0,navigator:typeof navigator<"u"?navigator:void 0,window:typeof window<"u"?window:void 0,self:typeof self<"u"?self:void 0,location:typeof location<"u"?location:void 0,isBrowserExtension:Fe()}}function cr(t){let e=t.location?.protocol;return e==="http:"||e==="https:"||!!t.isBrowserExtension||!!t.navigator&&"connection"in t.navigator}function De(t=X()){return t.document?.visibilityState==="hidden"}function M(t=X()){return t.navigator?.onLine===!1&&cr(t)}function dt(t=X()){return De(t)||M(t)}function ur(t){if(t.window&&typeof t.window.addEventListener=="function"&&typeof t.window.removeEventListener=="function")return t.window;if(t.self&&typeof t.self.addEventListener=="function"&&typeof t.self.removeEventListener=="function")return t.self}function lr(t,e=X()){let n=[];if(e.document&&typeof e.document.addEventListener=="function"&&typeof e.document.removeEventListener=="function"){let i=e.document;i.addEventListener("visibilitychange",t),n.push(()=>{i.removeEventListener("visibilitychange",t)})}let r=ur(e);return r&&(r.addEventListener("online",t),r.addEventListener("offline",t),n.push(()=>{r.removeEventListener("online",t),r.removeEventListener("offline",t)})),()=>{for(let i of n)i()}}function yt(t){let e=Math.round(t/1e3),n=Math.floor(e/(3600*24)),r=Math.floor((e-n*3600*24)/3600),i=Math.floor((e-n*3600*24-r*3600)/60),o=e-n*3600*24-r*3600-i*60,s="";return n&&(s+=V(n)+"d:"),r&&(s+=V(r)+"h:"),s+=V(i)+"m:"+V(o)+"s",s}function V(t){return t===0?"00":t>=10?t.toString():"0"+t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Re({url:t,body:e},n,r){let i={"Content-Type":"application/json"},o=n.getImmediate({optional:!0});if(o){let h=await o.getHeartbeatsHeader();h&&(i["X-Firebase-Client"]=h)}let s={method:"POST",body:JSON.stringify(e),headers:i,signal:r};B(r);let c;try{c=await fetch(t,s)}catch(h){throw g.create("fetch-network-error",{originalErrorMessage:h?.message})}if(c.status!==200)throw g.create("fetch-status-error",{httpStatus:c.status});let a;try{a=await c.json()}catch(h){throw g.create("fetch-parse-error",{originalErrorMessage:h?.message})}let u=a.ttl.match(/^([\d.]+)(s)$/);if(!u||!u[2]||isNaN(Number(u[1])))throw g.create("fetch-parse-error",{originalErrorMessage:`ttl field (timeToLive) is not in standard Protobuf Duration format: ${a.ttl}`});let p=Number(u[1])*1e3,f=Date.now();return{token:a.token,expireTimeMillis:f+p,issuedAtTimeMillis:f}}function fr(t,e){let{projectId:n,appId:r,apiKey:i}=t.options;return{url:`${Et}/projects/${n}/apps/${r}:${ir}?key=${i}`,body:{recaptcha_enterprise_token:e}}}function _t(t,e){let{projectId:n,appId:r,apiKey:i}=t.options;return{url:`${Et}/projects/${n}/apps/${r}:${or}?key=${i}`,body:{debug_token:e}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dr="firebase-app-check-database",hr=1,$="firebase-app-check-store",At="debug-token",q=null;function Tt(){return q||(q=new Promise((t,e)=>{try{let n=indexedDB.open(dr,hr);n.onsuccess=r=>{t(r.target.result)},n.onerror=r=>{e(g.create("storage-open",{originalErrorMessage:r.target.error?.message}))},n.onupgradeneeded=r=>{let i=r.target.result;r.oldVersion===0&&i.createObjectStore($,{keyPath:"compositeKey"})}}catch(n){e(g.create("storage-open",{originalErrorMessage:n?.message}))}}),q)}function pr(t){return Ct(vt(t))}function gr(t,e){return kt(vt(t),e)}function mr(t){return kt(At,t)}function br(){return Ct(At)}async function kt(t,e){let r=(await Tt()).transaction($,"readwrite"),o=r.objectStore($).put({compositeKey:t,value:e});return new Promise((s,c)=>{o.onsuccess=u=>{s()};let a=u=>{c(g.create("storage-set",{originalErrorMessage:u.target.error?.message}))};r.onerror=a,r.onabort=a})}async function Ct(t){let n=(await Tt()).transaction($,"readonly"),i=n.objectStore($).get(t);return new Promise((o,s)=>{i.onsuccess=a=>{let u=a.target.result;o(u?u.value:void 0)};let c=a=>{s(g.create("storage-get",{originalErrorMessage:a.target.error?.message}))};n.onerror=c,n.onabort=c})}function vt(t){return`${t.options.appId}-${t.name}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var C=new R("@firebase/app-check");/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Oe(t){if(P()){let e;try{e=await pr(t)}catch(n){C.warn(`Failed to read token from IndexedDB. Error: ${n}`)}return e}}function Er(t,e){return P()?gr(t,e).catch(n=>{C.warn(`Failed to write token to IndexedDB. Error: ${n}`)}):Promise.resolve()}async function wr(t){let e;try{e=await br()}catch{}if(e)return e;{let n=crypto.randomUUID(),r=`To use this token for app debugging, register it with your project.

Firebase App Check debug token: ${n}

`,i=t?.options.appId,o=t?.options.projectId;return o&&i?r+=`You can do so in the Firebase Console:
https://console.firebase.google.com/project/${o}/appcheck/apps?selectedAppId=${i}

Or using the Firebase CLI:
firebase appcheck:debugtokens:create ${n} --project ${o} --app ${i}

`:r+=`You will need to add it to your app's App Check settings in the Firebase Console for it to work.

`,r+=`Note: To keep your project secure, please revoke and delete this token using the
Firebase Console or the CLI (\`firebase appcheck:debugtokens:delete\`) when you finish debugging.

Warning: This debug token is a secret and should not be shared or uploaded to source code.

Debug Token Guide: https://firebase.google.com/docs/app-check/web/debug-provider
Firebase CLI install instructions: https://firebase.google.com/docs/cli
`,console.log(r),mr(n).catch(s=>C.warn(`Failed to persist debug token to IndexedDB. Error: ${s}`)),n}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xe(){return J().enabled}async function Pe(){let t=J();if(t.enabled&&t.token)return t.token.promise;throw Error(`
            Can't get debug token in production mode.
        `)}function yr(t){let e=re(),n=J();if(n.initialized=!0,typeof e.FIREBASE_APPCHECK_DEBUG_TOKEN!="string"&&e.FIREBASE_APPCHECK_DEBUG_TOKEN!==!0)return;n.enabled=!0;let r=new k;n.token=r,typeof e.FIREBASE_APPCHECK_DEBUG_TOKEN=="string"?r.resolve(e.FIREBASE_APPCHECK_DEBUG_TOKEN):r.resolve(wr(t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _r={error:"UNKNOWN_ERROR"};function Ar(t){return H.encodeString(JSON.stringify(t),!1)}function Y(t,e,{fromExchange:n}){let r=l(t);r.deleted||(r.token=e,r.wasLastFailureWhenHiddenOrOffline=!1,n&&(r.allowRequestsAfter=void 0),Ot(t,{token:e.token}),r.tokenRefresher?.reschedule())}function St(t){if(t instanceof _&&(t.code==="appCheck/throttled"||t.code==="appCheck/initial-throttle")){let e=t.customData?.allowRequestsAfter;return{httpStatus:Number(t.customData?.httpStatus),allowRequestsAfter:typeof e=="number"?e:void 0}}}function It(t){let e=St(t);return e!==void 0&&(e.httpStatus===403||e.httpStatus===404)}function Tr(t,e){let{token:n}=l(t);Ot(t,n&&m(n)?{token:n.token,internalError:e}:D(e))}function T(){return g.create("app-deleted")}function ht(t,e){let{app:n}=t,r=l(n),i=dt(),o=new k,s=new AbortController,c=()=>{clearTimeout(a),r.inFlightExchange===p&&(r.inFlightExchange=void 0)},a=setTimeout(()=>{c(),o.reject(N()),s.abort()},wt),u=()=>{c(),o.reject(T()),s.abort()},p={promise:o.promise.catch(f=>{if(c(),!r.deleted){let h=St(f);h?.allowRequestsAfter!==void 0&&(r.allowRequestsAfter=h.allowRequestsAfter);let b=It(f);Tr(n,f),r.deleted||((p.onlineDuringExchange||i&&!dt())&&!b&&!M()&&r.tokenRefresher?.isRunning()?(r.wasLastFailureWhenHiddenOrOffline=!1,r.tokenRefresher.start()):h?.allowRequestsAfter!==void 0&&r.tokenRefresher?.syncTimer(h.allowRequestsAfter+1))}throw f}).finally(c),cancel:u};return r.inFlightExchange=p,(async()=>{try{let f=await e(s.signal);if(s.signal.aborted||r.deleted)return;c();let h=Er(n,f);if(Y(n,f,{fromExchange:!0}),r.deleted){o.reject(T());return}let b=r.pendingWriteCancels??(r.pendingWriteCancels=new Set);b.add(u);try{await h}finally{b.delete(u)}if(s.signal.aborted||r.deleted){o.reject(T());return}o.resolve(f)}catch(f){o.reject(f)}})(),p.promise}async function Le(t,e=!1,n=!1){let r=t.app;Ie(r);let i=l(r);if(i.deleted)return D(T());i.tokenRefresher&&G(t);let o=i.token,s;if(o&&!m(o)&&(i.token=void 0,o=void 0),!o&&!e){if(i.cachedTokenPromise)await i.cachedTokenPromise,o=i.token&&m(i.token)?i.token:void 0;else if(!i.inFlightExchange){let a=await Oe(r);if(i.deleted)return D(T());i.token&&m(i.token)?o=i.token:a&&m(a)&&(Y(r,a,{fromExchange:!1}),o=a)}}if(i.deleted)return D(T());if(!e&&o&&m(o))return{token:o.token};try{let a=i.inFlightExchange?.promise;if(!a)if(xe()){let u=await Pe();if(i.deleted)return D(T());a=i.inFlightExchange?.promise??ht(t,p=>Re(_t(r,u),t.heartbeatServiceProvider,p))}else a=ht(t,u=>i.provider.getToken(!1,u));o=await a}catch(a){a.code==="appCheck/throttled"||a.code==="appCheck/initial-throttle"?C.warn(a.message):n&&!i.deleted&&C.error(a),s=a}if(i.deleted)return D(T());if(!s&&o)return{token:o.token};let c=i.token&&m(i.token)?i.token:o;return c&&m(c)?{token:c.token,internalError:s}:D(s)}async function kr(t){let e=t.app;Ie(e);let{provider:n,deleted:r}=l(e);if(r)throw T();if(xe()){let i=await Pe(),o=_t(e,i);o.body.limited_use=!0;let{token:s}=await Re(o,t.heartbeatServiceProvider);return{token:s}}else{let{token:i}=await n.getToken(!0);return{token:i}}}function Dt(t,e,n,r){let{app:i}=t,o=l(i);if(o.deleted)return;let s={next:n,error:r,type:e};if(o.tokenObservers=[...o.tokenObservers,s],o.token&&m(o.token)){let c=o.token;Promise.resolve().then(()=>{o.deleted||!o.tokenObservers.includes(s)||(n({token:c.token}),G(t))}).catch(()=>{})}Promise.resolve(o.cachedTokenPromise).then(()=>G(t))}function Rt(t,e){let n=l(t),r=n.tokenObservers.filter(i=>i.next!==e);r.length===0&&n.tokenRefresher?.isRunning()&&n.tokenRefresher.stop(),n.tokenObservers=r}function Cr(t){let e=l(t.app);e.deleted||e.eventListenersCleanup||(e.eventListenersCleanup=lr(n=>{let r=l(t.app),i=n?.type==="online"?"online":n?.type==="visibilitychange"&&!De()?"visible":void 0;i==="online"&&r.inFlightExchange&&(r.inFlightExchange.onlineDuringExchange=!0),r.tokenRefresher&&G(t,{trigger:i})}))}function G(t,{trigger:e}={}){let{app:n}=t,r=l(n);if(r.deleted)return;if(!(!!r.isTokenAutoRefreshEnabled&&r.tokenObservers.length>0)){r.tokenRefresher?.isRunning()&&r.tokenRefresher.stop();return}if(r.tokenRefresher||(r.tokenRefresher=Sr(t)),M()){r.tokenRefresher.isRunning()&&r.tokenRefresher.stop();return}r.tokenRefresher.isRunning()?e&&!r.inFlightExchange&&(e==="online"||r.wasLastFailureWhenHiddenOrOffline?(r.wasLastFailureWhenHiddenOrOffline=!1,r.tokenRefresher.start()):r.tokenRefresher.syncTimer()):(r.wasLastFailureWhenHiddenOrOffline=!1,r.tokenRefresher.start())}function vr(t){let e=l(t);if(e.deleted=!0,e.token=void 0,e.cachedTokenPromise=void 0,e.eventListenersCleanup?.(),e.eventListenersCleanup=void 0,e.tokenRefresher?.isRunning()&&e.tokenRefresher.stop(),e.tokenRefresher=void 0,e.inFlightExchange?.cancel(),e.pendingWriteCancels){for(let n of[...e.pendingWriteCancels])n();e.pendingWriteCancels.clear()}}function _e(t){let e=t.issuedAtTimeMillis+(t.expireTimeMillis-t.issuedAtTimeMillis)*.5+3e5,n=t.expireTimeMillis-300*1e3;return Math.min(e,n)}function Sr(t){let{app:e}=t;return new Te(async n=>{let r=l(e),i=()=>r.deleted||!n()?!0:M()?(r.tokenRefresher?.stop(),!0):!!(r.token&&m(r.token)&&_e(r.token)>Date.now());if(i())return;if(!r.inFlightExchange){if(r.cachedTokenPromise){if(await r.cachedTokenPromise,i())return}else{let c=r.token,a=await Oe(e);if(i())return;if(a&&m(a)){let u=_e(a)>Date.now();if((!r.token||!m(r.token)||u&&r.token===c&&a.expireTimeMillis>r.token.expireTimeMillis)&&(Y(e,a,{fromExchange:!1}),u||i()))return}}if(r.allowRequestsAfter!==void 0&&Date.now()<=r.allowRequestsAfter)return}let o=await Le(t,!0);if(r.deleted||!n())return;let s=o.error??o.internalError;if(s)throw s},n=>{let r=l(e);return M()?(r.wasLastFailureWhenHiddenOrOffline=!1,!1):(r.wasLastFailureWhenHiddenOrOffline=It(n)?!1:De(),!0)},n=>{let r=l(e),i=r.allowRequestsAfter!==void 0?Math.max(0,r.allowRequestsAfter+1-Date.now()):0;if(n!==void 0)return Math.max(n,i);let o=r.token?Math.max(0,_e(r.token)-Date.now()):0;return Math.max(i,o)},ft.RETRIAL_MIN_WAIT,ft.RETRIAL_MAX_WAIT)}function Ot(t,e){let n=l(t).tokenObservers;for(let r of n)try{if(r.type==="EXTERNAL"&&e.error!=null)r.error(e.error);else{if(r.type==="INTERNAL"&&(e.error!=null||e.internalError!=null))continue;r.next(e)}}catch{}}function m(t){return t.expireTimeMillis-Date.now()>0}function D(t){return{token:Ar(_r),error:t}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ce=class{constructor(e,n){this.app=e,this.heartbeatServiceProvider=n}_delete(){let{tokenObservers:e}=l(this.app);for(let n of e)Rt(this.app,n.next);return vr(this.app),Promise.resolve()}};function Ir(t,e){return new Ce(t,e)}function Dr(t){return{getToken:e=>Le(t,e),getLimitedUseToken:()=>kr(t),addTokenListener:e=>Dt(t,"INTERNAL",e),removeTokenListener:e=>Rt(t.app,e)}}var Rr="@firebase/app-check",Or="0.14.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xr="https://www.google.com/recaptcha/api.js",Pr="https://www.google.com/recaptcha/enterprise.js",Lr="https://www.gstatic.com/recaptcha/",ve=new WeakMap;function Br(t,e){return xt(t,e,!0)}function xt(t,e,n,r=!1){let i=new k;i.promise.catch(()=>{});let o=l(t);o.reCAPTCHAState={initialized:i,siteKey:e,isEnterprise:n,successCount:0,errorCount:0,initFailed:!1};let s,c,a,u=()=>{ve.delete(i),c&&a&&(c.removeEventListener("error",a),a=void 0)},p=x=>{u(),l(t).reCAPTCHAState?.initialized===i&&(x&&s?.remove(),c?.remove()),s=void 0,c=void 0,Nr(t,i)};ve.set(i,()=>p(!0));let f=Mr(t),h=ke(n);if(r?K(h):!!h)pt(t,e,n,h,f,i,u,()=>p(!0));else{let x=n?Pr+"?render=explicit":xr,Pt=new Set(Array.from(document.scripts));s=Fr(x,()=>{if(l(t).reCAPTCHAState?.initialized!==i||l(t).reCAPTCHAState?.initFailed){u();return}let Z=ke(n);if(!Z){p(!0);return}K(Z)||(c=Array.from(document.scripts).find(Q=>!Pt.has(Q)&&Q!==s&&Q.src.startsWith(Lr)),c&&(a=()=>{p(!0)},c.addEventListener("error",a,{once:!0}))),pt(t,e,n,Z,f,i,u,()=>p(!0))},()=>{p(!1)})}return i.promise}function Nr(t,e){let n=l(t).reCAPTCHAState;n?.initialized===e&&(n.initFailed=!0),e.reject(g.create("recaptcha-error"))}function pt(t,e,n,r,i,o,s,c){r.ready(()=>{let a=l(t).reCAPTCHAState;if(a?.initialized!==o||a.initFailed)return;let u=K(r)?r:ke(n)??r;if(!K(u)){c();return}try{Hr(t,e,u,i),s(),o.resolve(u)}catch(p){C.warn(`Failed to render reCAPTCHA widget: ${p?.message||p}`),c()}})}function gt(t,e,n){return e?e.aborted?(t.catch(()=>{}),Promise.reject(N())):new Promise((r,i)=>{let o=()=>{i(N()),n?.()};e.addEventListener("abort",o,{once:!0}),t.then(s=>{e.removeEventListener("abort",o),r(s)},s=>{e.removeEventListener("abort",o),i(s)})}):t}function Mr(t){let e=`fire_app_check_${t.name}`;if(!document.getElementById(e)){let n=document.createElement("div");n.id=e,n.style.display="none",(document.body||document.documentElement).appendChild(n)}return e}async function $r(t,e){Ie(t),B(e);let n=l(t).reCAPTCHAState;n.initFailed&&n.siteKey&&(xt(t,n.siteKey,!!n.isEnterprise,!0).catch(()=>{}),n=l(t).reCAPTCHAState);let r=n.initialized,i=await gt(r.promise,e,()=>{ve.get(r)?.()});B(e);let o=l(t).reCAPTCHAState,s=o.successCount??0,c=o.errorCount??0,a=await gt(new Promise((p,f)=>{let h=l(t).reCAPTCHAState;i.ready(()=>{if(e?.aborted){f(N());return}try{i.execute(h.widgetId,{action:"fire_app_check"}).then(p,b=>{f(g.create("recaptcha-error"))})}catch{f(g.create("recaptcha-error"))}})}),e);B(e);let u=l(t).reCAPTCHAState;if((u?.successCount??0)<=s||(u?.errorCount??0)!==c)throw u&&!u.hasWarnedOnRejectedToken&&(u.hasWarnedOnRejectedToken=!0,C.warn("reCAPTCHA did not report a successful attestation for this request; skipping the App Check token exchange.")),g.create("recaptcha-error");return u&&(u.hasWarnedOnRejectedToken=!1),a}function Hr(t,e,n,r){let i=n.render(r,{sitekey:e,size:"invisible",callback:()=>{let s=l(t).reCAPTCHAState;s&&(s.successCount=(s.successCount??0)+1)},"error-callback":()=>{let s=l(t).reCAPTCHAState;s&&(s.errorCount=(s.errorCount??0)+1)}}),o=l(t);o.reCAPTCHAState={...o.reCAPTCHAState,widgetId:i}}function Fr(t,e,n){let r=document.createElement("script");return lt(r,t),r.onload=e,r.onerror=()=>{r.remove(),n()},document.head.appendChild(r),r}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Se=class t{constructor(e){this._siteKey=e,this._throttleData=null}async getToken(e=!1,n){Ur(this._throttleData);let r=await $r(this._app,n);B(n);let i;try{let o=fr(this._app,r);e&&(o.body.limited_use=!0),i=await Re(o,this._heartbeatServiceProvider,n)}catch(o){throw!n?.aborted&&o.code?.includes("fetch-status-error")?(this._throttleData=zr(Number(o.customData?.httpStatus),this._throttleData),g.create("initial-throttle",{time:yt(this._throttleData.allowRequestsAfter-Date.now()),httpStatus:this._throttleData.httpStatus,allowRequestsAfter:this._throttleData.allowRequestsAfter})):o}return n?.aborted||(this._throttleData=null),i}initialize(e){this._app=e,this._heartbeatServiceProvider=ye(e,"heartbeat"),Br(e,this._siteKey).catch(()=>{})}isEqual(e){return e instanceof t?this._siteKey===e._siteKey:!1}};function zr(t,e){if(t===404||t===403)return{backoffCount:1,allowRequestsAfter:Date.now()+sr,httpStatus:t};{let n=e?e.backoffCount:0,r=Ue(n,1e3,2);return{backoffCount:n+1,allowRequestsAfter:Date.now()+r,httpStatus:t}}}function Ur(t){if(t&&Date.now()-t.allowRequestsAfter<=0)throw g.create("throttled",{time:yt(t.allowRequestsAfter-Date.now()),httpStatus:t.httpStatus,allowRequestsAfter:t.allowRequestsAfter})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wr(t=ot(),e){t=We(t);let n=ye(t,"app-check");if(J().initialized||yr(t),xe()&&Pe().then(i=>{console.log(`Firebase App Check debug token: ${i}`)}),n.isInitialized()){let i=n.getImmediate(),o=n.getOptions();if(o&&!!o.isTokenAutoRefreshEnabled==!!e.isTokenAutoRefreshEnabled&&o.provider?.isEqual(e.provider))return i;throw g.create("already-initialized",{appName:t.name})}jr(t,e.provider,e.isTokenAutoRefreshEnabled);let r=n.initialize({options:e});return Cr(r),l(t).isTokenAutoRefreshEnabled&&Dt(r,"INTERNAL",()=>{}),r}function jr(t,e,n=!1){let r=rr(t,{...bt});r.activated=!0,r.provider=e;let i=Oe(t).then(o=>(!r.deleted&&!r.token&&o&&m(o)&&Y(t,o,{fromExchange:!1}),o)).finally(()=>{r.cachedTokenPromise===i&&(r.cachedTokenPromise=void 0)});r.cachedTokenPromise=i,r.isTokenAutoRefreshEnabled=n&&t.automaticDataCollectionEnabled,!t.automaticDataCollectionEnabled&&n&&C.warn("`isTokenAutoRefreshEnabled` is true but `automaticDataCollectionEnabled` was set to false during `initializeApp()`. This blocks automatic token refresh."),r.provider.initialize(t)}async function Vr(t,e){let n=await Le(t,e);if(n.error)throw n.error;if(n.internalError)throw n.internalError;return{token:n.token}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qr="app-check",mt="app-check-internal";function Kr(){O(new E(qr,t=>{let e=t.getProvider("app").getImmediate(),n=t.getProvider("heartbeat");return Ir(e,n)},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((t,e,n)=>{t.getProvider(mt).initialize()})),O(new E(mt,t=>{let e=t.getProvider("app-check").getImmediate();return Dr(e)},"PUBLIC").setInstantiationMode("EXPLICIT")),I(Rr,Or)}Kr();export{Se as ReCaptchaEnterpriseProvider,Vr as getToken,it as initializeApp,Wr as initializeAppCheck};
