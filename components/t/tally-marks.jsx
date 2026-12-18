import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="6" x2="6" y1="5" y2="19"/><line x1="9.5" x2="9.5" y1="5" y2="19"/><line x1="13" x2="13" y1="5" y2="19"/><line x1="16.5" x2="16.5" y1="5" y2="19"/><line x1="3.5" x2="19.5" y1="15.5" y2="8.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tally-marks"} {...others} />);
}

export default Component;
