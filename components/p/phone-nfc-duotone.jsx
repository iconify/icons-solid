import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/y/ya-zj9bzc.css';
import '../../css/k/k70dtxn9w.css';
import '../../css/o/oyh722gtz.css';
import '../../css/s/swa2_qbpn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ya-zj9bzc"/><path class="k70dtxn9w"/><path class="oyh722gtz"/><path class="swa2_qbpn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:phone-nfc-duotone"} {...others} />);
}

export default Component;
