import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e_5ra_b6p.css';
import '../../css/r/ralz4rb5v.css';
import '../../css/d/doedg07wk.css';
import '../../css/t/tlin04gpf.css';
import '../../css/n/nsgrx-dmr.css';
import '../../css/g/g8kta_oip.css';
import '../../css/z/zdklv0ren.css';
import '../../css/j/jrjttzb-x.css';
import '../../css/o/o153fcb1q.css';
import '../../css/q/qhgdxx81v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e_5ra_b6p wm-shadow"/><path class="ralz4rb5v wm-shadow"/><path class="doedg07wk"/><path class="tlin04gpf"/><path class="nsgrx-dmr"/><path class="g8kta_oip"/><path class="zdklv0ren"/><path class="jrjttzb-x wm-shine"/><path class="o153fcb1q wm-shine"/><path class="qhgdxx81v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:a-arrow-down"} {...others} />);
}

export default Component;
