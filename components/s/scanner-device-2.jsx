import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r_v3pmbvg.css';
import '../../css/v/v6-1z05qy.css';
import '../../css/r/r01rxybgl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r_v3pmbvg"/><path class="v6-1z05qy"/><path class="r01rxybgl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:scanner-device-2"} {...others} />);
}

export default Component;
