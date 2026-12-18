import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r8hn1ub2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r8hn1ub2x"/><line x1="7.5" x2="7.5" y1="8" y2="16"/><line x1="12" x2="12" y1="8" y2="16"/><line x1="16.5" x2="16.5" y1="8" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:air-mattress"} {...others} />);
}

export default Component;
