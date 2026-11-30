import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/l/l2bcowbjy.css';
import '../../css/d/d-86gqbxp.css';
import '../../css/u/ulz4qzfmi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ik_uxnbab"/><path class="l2bcowbjy"/><path class="d-86gqbxp"/><path class="ulz4qzfmi"/><path class="ik_uxnbab"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:search-code-duotone"} {...others} />);
}

export default Component;
