import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kmwlpv2lw.css';
import '../../css/c/c38mr9b_i.css';
import '../../css/w/wug__ybxj.css';
import '../../css/j/jlzugdsit.css';
import '../../css/n/nyr8osnsm.css';
import '../../css/v/vtk-4lbic.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kmwlpv2lw"/><path class="c38mr9b_i"/><path class="wug__ybxj"/><path class="jlzugdsit"/><path class="nyr8osnsm"/><path class="vtk-4lbic"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chart-no-axes-column-decreasing-duotone"} {...others} />);
}

export default Component;
