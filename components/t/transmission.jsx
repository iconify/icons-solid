import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gc4-wjbia.css';
import '../../css/m/mxldclb6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gc4-wjbia"/><path class="mxldclb6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:transmission"} {...others} />);
}

export default Component;
