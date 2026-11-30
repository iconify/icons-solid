import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t_v7y5b8c.css';
import '../../css/i/iq4s5slzo.css';
import '../../css/m/m6f2fgddk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t_v7y5b8c"/><path class="iq4s5slzo"/><path class="m6f2fgddk"/><path class="t_v7y5b8c"/><path class="iq4s5slzo"/><path class="m6f2fgddk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:layout-freeform-duotone"} {...others} />);
}

export default Component;
