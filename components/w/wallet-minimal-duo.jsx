import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yxgw6d1_c.css';
import '../../css/s/sfryzzoev.css';
import '../../css/s/sqh3c50mp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yxgw6d1_c"/><path class="sfryzzoev wm-a"/><path class="sqh3c50mp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:wallet-minimal-duo"} {...others} />);
}

export default Component;
