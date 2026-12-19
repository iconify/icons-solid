import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nx24h4zjq.css';
import '../../css/s/s-azzvb7v.css';
import '../../css/h/h386iwsom.css';
import '../../css/h/hk4ymwbgw.css';
import '../../css/t/tftj_lbtz.css';
import '../../css/q/qzorpmbif.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nx24h4zjq"/><path class="s-azzvb7v"/><path class="h386iwsom"/><path class="hk4ymwbgw"/><path class="tftj_lbtz"/><path class="qzorpmbif"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mini-music-sqaure-broken"} {...others} />);
}

export default Component;
