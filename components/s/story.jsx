import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mw9gxyimv.css';
import '../../css/o/ot_z0cceb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mw9gxyimv"/><path class="ot_z0cceb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:story"} {...others} />);
}

export default Component;
