import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nkbpq1_li.css';
import '../../css/v/vd8knob0s.css';
import '../../css/d/dsm1y1bxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nkbpq1_li"/><path class="vd8knob0s"/><path class="dsm1y1bxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pen-remove-bold"} {...others} />);
}

export default Component;
