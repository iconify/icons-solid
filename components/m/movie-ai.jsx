import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ivqy5_skf.css';
import '../../css/k/knxh9-cgx.css';
import '../../css/k/ktrzxce0k.css';
import '../../css/b/b4u1sjixm.css';
import '../../css/q/qo8-3eb6g.css';
import '../../css/b/b6f2k_ggc.css';
import '../../css/a/adji7pbdk.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ivqy5_skf"/><path class="knxh9-cgx"/><path class="ktrzxce0k"/><path class="b4u1sjixm"/><path class="qo8-3eb6g"/><path class="b6f2k_ggc"/><path class="adji7pbdk"/><path class="rytnqh4-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:movie-ai"} {...others} />);
}

export default Component;
