import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fyq3bsb0x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fyq3bsb0x"/><line x1="3" x2="10.5" y1="6.5" y2="6.5"/><line x1="3" x2="10.5" y1="10.25" y2="10.25"/><line x1="3" x2="10.5" y1="13.75" y2="13.75"/><line x1="3" x2="10.5" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:high-beam"} {...others} />);
}

export default Component;
