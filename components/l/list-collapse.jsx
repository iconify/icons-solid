import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t2o5z2bej.css';
import '../../css/t/tee3b-ble.css';
import '../../css/b/bl1_gunxq.css';
import '../../css/n/nk554-btd.css';
import '../../css/k/kk3-9ab_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t2o5z2bej"/><path class="tee3b-ble"/><path class="bl1_gunxq"/><path class="nk554-btd"/><path class="kk3-9ab_p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-collapse"} {...others} />);
}

export default Component;
