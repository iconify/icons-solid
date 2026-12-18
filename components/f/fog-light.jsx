import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fyq3bsb0x.css';
import '../../css/z/z0j07tbnz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fyq3bsb0x"/><line x1="10.5" x2="3.5" y1="7" y2="8.5"/><line x1="10.5" x2="3.5" y1="11.25" y2="12.75"/><line x1="10.5" x2="3.5" y1="15.5" y2="17"/><path class="z0j07tbnz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fog-light"} {...others} />);
}

export default Component;
