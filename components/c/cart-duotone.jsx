import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d3mjpebky.css';
import '../../css/g/gyrh34b9h.css';
import '../../css/w/w47-mzbio.css';
import '../../css/m/m_yxe9b4r.css';
import '../../css/p/pz9e_6cdy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="d3mjpebky"/><path class="gyrh34b9h"/><path class="w47-mzbio"/><path class="m_yxe9b4r"/><path class="pz9e_6cdy"/><path class="gyrh34b9h"/><path class="w47-mzbio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cart-duotone"} {...others} />);
}

export default Component;
