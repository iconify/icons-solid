import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd4cu32sh.css';
import '../../css/i/i_bv6-boj.css';
import '../../css/f/fo_vbgbmo.css';
import '../../css/m/mv4uvtbcm.css';
import '../../css/t/tl9ot-bao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vd4cu32sh"/><path class="i_bv6-boj"/><path class="fo_vbgbmo"/><path class="mv4uvtbcm"/><path class="tl9ot-bao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sort-vertical-circle"} {...others} />);
}

export default Component;
