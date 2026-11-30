import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/na6ft_hjr.css';
import '../../css/g/gyxgvcy-v.css';
import '../../css/d/dkhr_86fu.css';
import '../../css/u/udimcu0qp.css';
import '../../css/h/hcn-wubvk.css';
import '../../css/t/toy0nxbdm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="na6ft_hjr"/><path class="gyxgvcy-v"/><path class="dkhr_86fu"/><path class="udimcu0qp"/><path class="hcn-wubvk"/><path class="toy0nxbdm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-horizontal-space-between-filled"} {...others} />);
}

export default Component;
