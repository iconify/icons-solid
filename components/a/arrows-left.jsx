import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dl0xyubfp.css';
import '../../css/e/elrel4q7x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="20" x2="4" y1="7" y2="7"/><path class="dl0xyubfp"/><line x1="20" x2="4" y1="17" y2="17"/><path class="elrel4q7x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-left"} {...others} />);
}

export default Component;
