import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rai1gacvo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rai1gacvo"/><line x1="10" x2="10" y1="3" y2="5.5"/><line x1="3" x2="5.5" y1="10" y2="10"/><line x1="5.25" x2="6.75" y1="5.25" y2="6.75"/><line x1="13.75" x2="15.25" y1="6.25" y2="4.75"/><line x1="6.25" x2="4.75" y1="13.75" y2="15.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pointer-click"} {...others} />);
}

export default Component;
