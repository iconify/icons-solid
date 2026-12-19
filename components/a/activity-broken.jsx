import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ama8mzbrv.css';
import '../../css/c/c1d774bfc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ama8mzbrv"/><path class="c1d774bfc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:activity-broken"} {...others} />);
}

export default Component;
