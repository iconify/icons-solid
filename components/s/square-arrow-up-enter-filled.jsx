import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/t/tgazpgbpg.css';
import '../../css/z/z-a34cbpr.css';
import '../../css/s/s55olbcqz.css';
import '../../css/m/mx4vdbcoq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGKsm5Mewc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tgazpgbpg"/><path class="z-a34cbpr"/></mask><g mask="url(#SVGKsm5Mewc)"><path class="s55olbcqz"/></g><path class="mx4vdbcoq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-up-enter-filled"} {...others} />);
}

export default Component;
