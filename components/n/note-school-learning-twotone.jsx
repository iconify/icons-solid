import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vz3t3ybuh.css';
import '../../css/e/e83_cdc1o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vz3t3ybuh"/><path class="e83_cdc1o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-school-learning-twotone"} {...others} />);
}

export default Component;
