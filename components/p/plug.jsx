import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ofmswczdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ofmswczdf"/><line x1="9" x2="9" y1="7" y2="3"/><line x1="15" x2="15" y1="7" y2="3"/><line x1="12" x2="12" y1="16.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:plug"} {...others} />);
}

export default Component;
