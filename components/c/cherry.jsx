import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jm6508b3g.css';
import '../../css/k/keda0t6xz.css';
import '../../css/j/j-79nrefc.css';
import '../../css/g/gw7pox__o.css';
import '../../css/k/k-ldx_byv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><circle class="jm6508b3g"/><circle class="keda0t6xz"/><path class="j-79nrefc"/><path class="gw7pox__o wm-a"/><circle class="k-ldx_byv wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cherry"} {...others} />);
}

export default Component;
