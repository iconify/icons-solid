import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ub8i_wb2y.css';
import '../../css/g/g5s738u_w.css';
import '../../css/d/d-r9l4d2j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ub8i_wb2y"/><path class="g5s738u_w"/><path class="d-r9l4d2j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emercoin-emc-broken"} {...others} />);
}

export default Component;
