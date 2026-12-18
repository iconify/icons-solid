import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vk7fmqb-g.css';
import '../../css/p/pcf90qafd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vk7fmqb-g"/><line x1="5.25" x2="5.25" y1="4.5" y2="10.5"/><line x1="9.75" x2="9.75" y1="4.5" y2="12"/><line x1="14.25" x2="14.25" y1="7.5" y2="12.75"/><line x1="18.75" x2="18.75" y1="7.5" y2="11.5"/><path class="pcf90qafd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:aurora"} {...others} />);
}

export default Component;
