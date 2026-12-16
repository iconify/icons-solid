import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iuq563b-u.css';
import '../../css/m/myxa89bvk.css';
import '../../css/r/r52jolbzm.css';
import '../../css/m/mjyyd3bce.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="iuq563b-u wm-k"/><path class="myxa89bvk wm-a"/><path class="r52jolbzm wm-k"/><circle class="mjyyd3bce wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:vacuum-duo"} {...others} />);
}

export default Component;
