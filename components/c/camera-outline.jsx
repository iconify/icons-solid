import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lfcfs3bxh.css';
import '../../css/p/p__hmlbrf.css';
import '../../css/h/hakf8v83k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lfcfs3bxh"/><path class="p__hmlbrf"/><path class="hakf8v83k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:camera-outline"} {...others} />);
}

export default Component;
