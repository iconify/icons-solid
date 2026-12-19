import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lbkhvpm_l.css';
import '../../css/i/imb1_vbcb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lbkhvpm_l"/><path class="imb1_vbcb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:refresh-square-2-broken"} {...others} />);
}

export default Component;
