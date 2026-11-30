import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/uf3h6_bbe.css';
import '../../css/p/p0mxnlb6e.css';
import '../../css/x/xmopbdc-t.css';
import '../../css/t/tdkluy51h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="uf3h6_bbe"/><path class="p0mxnlb6e"/><path class="xmopbdc-t"/><path class="tdkluy51h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:flask-round-duotone"} {...others} />);
}

export default Component;
