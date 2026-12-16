import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h4oaybclh.css';
import '../../css/n/nxb1qee-w.css';
import '../../css/p/p_n5j0y9e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h4oaybclh wm-k"/><path class="nxb1qee-w wm-k"/><path class="p_n5j0y9e wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sun-snow-duo"} {...others} />);
}

export default Component;
