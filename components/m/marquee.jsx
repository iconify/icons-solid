import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r04rfibby.css';
import '../../css/c/c4s8k4b1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r04rfibby"/><line x1="9" x2="10" y1="3" y2="3"/><line x1="3" x2="3" y1="9" y2="10"/><line x1="16" x2="16" y1="9" y2="10"/><line x1="9" x2="10" y1="16" y2="16"/><path class="c4s8k4b1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:marquee"} {...others} />);
}

export default Component;
