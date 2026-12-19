import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c2janu9_r.css';
import '../../css/w/wi9eoib1r.css';
import '../../css/z/zs_xwf8ek.css';
import '../../css/c/cmutmcbak.css';
import '../../css/i/ikxrfnb4b.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c2janu9_r"/><path class="wi9eoib1r"/><path class="zs_xwf8ek"/><path class="cmutmcbak"/><path class="ikxrfnb4b"/><path class="ew6244cld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:voice-square-outline"} {...others} />);
}

export default Component;
