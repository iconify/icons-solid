import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/n/nv-hj6blo.css';
import '../../css/j/jb-3_6bcc.css';
import '../../css/m/m36t4-eyl.css';
import '../../css/r/rqla371fj.css';
import '../../css/c/cc0nm9avr.css';
import '../../css/k/kl-95hmcm.css';
import '../../css/w/w3by2ib8w.css';
import '../../css/a/ahljewbxa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="nv-hj6blo"/><path class="jb-3_6bcc"/><path class="m36t4-eyl"/><path class="rqla371fj"/><path class="cc0nm9avr"/><path class="kl-95hmcm"/><path class="w3by2ib8w"/><path class="ahljewbxa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:server-connect"} {...others} />);
}

export default Component;
