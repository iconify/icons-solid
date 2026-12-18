import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k4drxp1qh.css';
import '../../css/j/j_6im2_-k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k4drxp1qh"/><path class="j_6im2_-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:scanner"} {...others} />);
}

export default Component;
