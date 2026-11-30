import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/d/d-86gqbxp.css';
import '../../css/f/f_-gw6caf.css';
import '../../css/t/t03598l6x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ik_uxnbab"/><path class="ik_uxnbab"/><path class="d-86gqbxp"/><path class="f_-gw6caf"/><path class="t03598l6x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:search-alert-duotone"} {...others} />);
}

export default Component;
