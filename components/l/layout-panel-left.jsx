import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i45bnfpbi.css';
import '../../css/d/daa37shot.css';
import '../../css/r/r8wp_rbyq.css';
import '../../css/w/w3mimvb9e.css';
import '../../css/y/y412r7ahx.css';
import '../../css/e/eyenqslhn.css';
import '../../css/h/hc41cwb2n.css';
import '../../css/j/j_0palb5l.css';
import '../../css/a/axiq2_b5v.css';
import '../../css/y/ydr1s0b2y.css';
import '../../css/g/g_ezl2bto.css';
import '../../css/r/rv9ov1bmw.css';
import '../../css/f/fqxh5cbuv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="i45bnfpbi wm-k"/><path class="daa37shot wm-k"/><path class="r8wp_rbyq wm-k"/><path class="w3mimvb9e wm-k"/><path class="wm-shine y412r7ahx"/><path class="eyenqslhn wm-a"/><path class="hc41cwb2n wm-a"/><path class="j_0palb5l wm-a"/><path class="axiq2_b5v wm-shine"/><path class="wm-a ydr1s0b2y"/><path class="g_ezl2bto wm-a"/><path class="rv9ov1bmw wm-a"/><path class="fqxh5cbuv wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:layout-panel-left"} {...others} />);
}

export default Component;
