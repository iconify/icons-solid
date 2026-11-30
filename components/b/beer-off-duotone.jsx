import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v_wzracbr.css';
import '../../css/q/q-zrjrtci.css';
import '../../css/m/ml9uu3bzz.css';
import '../../css/n/n-d15kcwb.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/o/ocqsblb4f.css';
import '../../css/l/lzn7pobug.css';
import '../../css/q/q79g57zgi.css';
import '../../css/o/ocwibrb0e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v_wzracbr"/><path class="q-zrjrtci"/><path class="ml9uu3bzz"/><path class="n-d15kcwb"/><path class="sxs-rfblv"/><path class="ocqsblb4f"/><path class="lzn7pobug"/><path class="q79g57zgi"/><path class="ocwibrb0e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:beer-off-duotone"} {...others} />);
}

export default Component;
