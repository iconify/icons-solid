import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/ffbn-0p0y.css';
import '../../css/q/qcp732bgp.css';
import '../../css/g/gdrkvubgi.css';
import '../../css/u/uilgr-blv.css';
import '../../css/a/agx56bc7q.css';
import '../../css/k/kng8cebte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ffbn-0p0y"/><path class="qcp732bgp"/><path class="gdrkvubgi"/><path class="uilgr-blv"/><path class="agx56bc7q"/><path class="kng8cebte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:save-plus-duotone"} {...others} />);
}

export default Component;
