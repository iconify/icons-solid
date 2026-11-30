import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qw9th2zmc.css';
import '../../css/l/lt_7okzxo.css';
import '../../css/k/kg7g8dkpg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGwm41ye4e" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qw9th2zmc"/></mask><g mask="url(#SVGwm41ye4e)"><path class="lt_7okzxo"/><path class="kg7g8dkpg"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:torus-filled"} {...others} />);
}

export default Component;
