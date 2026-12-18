import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/itusokvua.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="itusokvua"/><line x1="12" x2="10.75" y1="8.25" y2="11.5"/><line x1="12" x2="13.25" y1="8.25" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sack"} {...others} />);
}

export default Component;
