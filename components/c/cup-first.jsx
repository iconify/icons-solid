import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y863xzlux.css';
import '../../css/i/i1zpfp07e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y863xzlux"/><path class="i1zpfp07e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cup-first"} {...others} />);
}

export default Component;
