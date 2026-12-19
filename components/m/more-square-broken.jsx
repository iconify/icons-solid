import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ama8mzbrv.css';
import '../../css/y/yhm3ergsu.css';
import '../../css/y/yel7nqk4w.css';
import '../../css/y/yfktqp9rd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ama8mzbrv"/><path class="yhm3ergsu"/><path class="yel7nqk4w"/><path class="yfktqp9rd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:more-square-broken"} {...others} />);
}

export default Component;
