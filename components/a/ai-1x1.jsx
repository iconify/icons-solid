import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dbzzkubzu.css';
import '../../css/v/v72wjjzip.css';
import '../../css/z/zxtzfcbwu.css';
import '../../css/j/jc8mxr8ul.css';
import '../../css/p/p5iiwl7lj.css';
import '../../css/h/hkd5473sr.css';
import '../../css/c/c4_g7lvhi.css';
import '../../css/a/apkqvdbji.css';
import '../../css/t/tzno4iduo.css';
import '../../css/k/kxdm0_b-d.css';

const viewBox = {"width":512,"height":512};
const content = `<defs><path id="SVGxha8yeWa" class="dbzzkubzu"/></defs><path class="v72wjjzip"/><path class="zxtzfcbwu"/><path class="jc8mxr8ul"/><path class="p5iiwl7lj"/><path class="hkd5473sr"/><path class="c4_g7lvhi"/><g transform="matrix(2.9215 0 0 2.79609 -404.7 -44.3)"><use href="#SVGxha8yeWa"/><circle class="apkqvdbji"/></g><g transform="matrix(-1.36536 -2.47207 2.58314 -1.30587 495.9 1025.7)"><use href="#SVGxha8yeWa"/><circle class="apkqvdbji"/></g><g transform="rotate(122.1 594.1 147.8)scale(2.83028 2.8864)skewX(2.3)"><use href="#SVGxha8yeWa"/><circle class="apkqvdbji"/></g><path class="tzno4iduo"/><path class="kxdm0_b-d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ai-1x1"} {...others} />);
}

export default Component;
