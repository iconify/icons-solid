import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pibi4xbmu.css';
import '../../css/h/hm302tbem.css';
import '../../css/n/nfravubbr.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/q/qz1tlxbum.css';
import '../../css/e/eojg2sb0b.css';
import '../../css/a/alrx3_9qt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pibi4xbmu"/><path class="hm302tbem"/><path class="nfravubbr"/><g class="fj-6xh4wb"><path class="qz1tlxbum"/><path class="eojg2sb0b"/><path class="alrx3_9qt"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brifecase-tick-twotone"} {...others} />);
}

export default Component;
