import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/l/lhn1occcp.css';
import '../../css/r/rq3kv2xzk.css';
import '../../css/d/d-86gqbxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ik_uxnbab"/><path class="lhn1occcp"/><path class="rq3kv2xzk"/><path class="ik_uxnbab"/><path class="d-86gqbxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:search-x-duotone"} {...others} />);
}

export default Component;
