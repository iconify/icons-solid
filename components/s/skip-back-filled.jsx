import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lt6busmqi.css';
import '../../css/u/urpnajb8c.css';
import '../../css/l/lalgynafb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lt6busmqi"/><path class="urpnajb8c"/><path class="lalgynafb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:skip-back-filled"} {...others} />);
}

export default Component;
