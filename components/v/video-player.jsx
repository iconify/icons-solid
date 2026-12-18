import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mps8v10wo.css';
import '../../css/q/qok2qh3pi.css';
import '../../css/v/vav068b8b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="mps8v10wo"/><path class="qok2qh3pi"/><line x1="6" x2="18" y1="16.5" y2="16.5"/><circle class="vav068b8b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:video-player"} {...others} />);
}

export default Component;
