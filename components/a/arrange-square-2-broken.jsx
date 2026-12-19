import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u62ew1eqb.css';
import '../../css/q/qy7v-tbpo.css';
import '../../css/d/dtteekxxi.css';
import '../../css/k/kt72i2bgx.css';
import '../../css/i/imb1_vbcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u62ew1eqb"/><path class="qy7v-tbpo"/><path class="dtteekxxi"/><path class="kt72i2bgx"/><path class="imb1_vbcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrange-square-2-broken"} {...others} />);
}

export default Component;
