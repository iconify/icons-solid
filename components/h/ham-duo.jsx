import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nbbszx4tk.css';
import '../../css/v/v2p5_64xd.css';
import '../../css/d/dtxcuvzri.css';
import '../../css/i/i3rpwm_tr.css';
import '../../css/d/dfw4rxbww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nbbszx4tk wm-a"/><path class="v2p5_64xd wm-a"/><path class="dtxcuvzri wm-k"/><path class="i3rpwm_tr wm-k"/><path class="dfw4rxbww wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ham-duo"} {...others} />);
}

export default Component;
