import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/r/rqz573eio.css';
import '../../css/l/lof0wdbyk.css';
import '../../css/y/y_sdx878n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ik_uxnbab"/><path class="ik_uxnbab"/><path class="rqz573eio"/><path class="lof0wdbyk"/><path class="y_sdx878n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zoom-in-duotone"} {...others} />);
}

export default Component;
