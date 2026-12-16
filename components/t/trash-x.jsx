import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/ocltlwt7l.css';
import '../../css/n/n3m_rlble.css';
import '../../css/e/eevxbvbab.css';
import '../../css/l/lag8_ac-f.css';
import '../../css/x/xi_d_7bld.css';
import '../../css/k/kris0pbfh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ocltlwt7l wm-shadow"/><path class="n3m_rlble"/><path class="eevxbvbab"/><path class="lag8_ac-f"/><path class="xi_d_7bld"/><path class="kris0pbfh wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:trash-x"} {...others} />);
}

export default Component;
