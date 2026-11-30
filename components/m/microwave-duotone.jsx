import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/htooc8ygo.css';
import '../../css/i/iysbe67xm.css';
import '../../css/k/kfpahiq6h.css';
import '../../css/a/aapqfdb7s.css';
import '../../css/r/rk1k3cc1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="htooc8ygo"/><path class="htooc8ygo"/><path class="iysbe67xm"/><path class="kfpahiq6h"/><path class="aapqfdb7s"/><path class="rk1k3cc1h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:microwave-duotone"} {...others} />);
}

export default Component;
