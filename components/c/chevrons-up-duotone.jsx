import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wzsl-eb_f.css';
import '../../css/m/m_detsbop.css';
import '../../css/a/a41mdbbsk.css';
import '../../css/d/d-dykbtxz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wzsl-eb_f"/><path class="m_detsbop"/><path class="a41mdbbsk"/><path class="d-dykbtxz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:chevrons-up-duotone"} {...others} />);
}

export default Component;
