import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kbi__8bvq.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/q/q-31pobbi.css';
import '../../css/w/wlnpkzbea.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kbi__8bvq"/><path class="sxs-rfblv"/><path class="q-31pobbi"/><path class="wlnpkzbea"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:message-off-duotone"} {...others} />);
}

export default Component;
