import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l3_0s0bhf.css';
import '../../css/d/d46a-1tlf.css';
import '../../css/v/vxpn6mhcu.css';
import '../../css/n/necyhjw-d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l3_0s0bhf"/><path class="d46a-1tlf"/><path class="vxpn6mhcu"/><path class="necyhjw-d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:earbuds-filled"} {...others} />);
}

export default Component;
