import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ymy7-45am.css';
import '../../css/p/p5u8wwbaa.css';
import '../../css/m/m5unfsofg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ymy7-45am"/><path class="p5u8wwbaa"/><path class="m5unfsofg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wind"} {...others} />);
}

export default Component;
