import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t8-l2ubqr.css';
import '../../css/i/ixpn2vbwc.css';
import '../../css/f/ftdjlk0cq.css';
import '../../css/u/uh6mzobss.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="t8-l2ubqr"/><path class="ixpn2vbwc"/><circle class="ftdjlk0cq"/><path class="uh6mzobss"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-spotlight"} {...others} />);
}

export default Component;
