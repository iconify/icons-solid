import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ccweujift.css';
import '../../css/a/ag9ew65-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ccweujift"/><path class="ag9ew65-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text-bold"} {...others} />);
}

export default Component;
