import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/isjyfrblb.css';
import '../../css/i/iq_0vs8_m.css';
import '../../css/u/uxoar_31z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG9gNDeRwP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="isjyfrblb"/></mask><g mask="url(#SVG9gNDeRwP)"><path class="iq_0vs8_m"/></g><path class="uxoar_31z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:power-filled"} {...others} />);
}

export default Component;
