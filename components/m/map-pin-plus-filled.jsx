import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x2hvusb_b.css';
import '../../css/e/e48vk-gnp.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/r/rds9ujb9z.css';
import '../../css/q/qsu9n_98r.css';
import '../../css/e/e-3fufbxq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x2hvusb_b"/><path class="e48vk-gnp"/><path class="g-kmxqb-l"/><path class="rds9ujb9z"/><path class="qsu9n_98r"/><path class="e-3fufbxq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-pin-plus-filled"} {...others} />);
}

export default Component;
