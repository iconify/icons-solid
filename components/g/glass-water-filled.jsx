import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/mzy18dbvo.css';
import '../../css/k/k2x-6cc7b.css';
import '../../css/u/u2_viogkk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGjOq6n9YA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="mzy18dbvo"/></mask><g mask="url(#SVGjOq6n9YA)"><path class="k2x-6cc7b"/><path class="u2_viogkk"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:glass-water-filled"} {...others} />);
}

export default Component;
