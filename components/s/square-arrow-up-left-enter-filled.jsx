import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/c7qmnuoen.css';
import '../../css/a/ah1x3j9ua.css';
import '../../css/s/s55olbcqz.css';
import '../../css/l/ln2_v4brh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG2w93RoKE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="c7qmnuoen"/><path class="ah1x3j9ua"/></mask><g mask="url(#SVG2w93RoKE)"><path class="s55olbcqz"/></g><path class="ln2_v4brh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-up-left-enter-filled"} {...others} />);
}

export default Component;
