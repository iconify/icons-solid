import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zwa54jv4d.css';
import '../../css/q/qrxih233y.css';
import '../../css/r/rr0708caj.css';
import '../../css/y/yj5b8obal.css';
import '../../css/c/c3hn31brr.css';
import '../../css/b/bi2h2z6hy.css';
import '../../css/t/t59v-cc5v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow zwa54jv4d"/><path class="qrxih233y"/><path class="rr0708caj"/><path class="yj5b8obal"/><path class="c3hn31brr"/><path class="bi2h2z6hy wm-shine"/><path class="t59v-cc5v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:playground"} {...others} />);
}

export default Component;
