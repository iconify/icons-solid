import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fvkl8wrkp.css';
import '../../css/j/jo4zo_b6h.css';
import '../../css/t/tpbj3bcgj.css';
import '../../css/h/h4-fy_bad.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fvkl8wrkp wm-k"/><path class="jo4zo_b6h wm-a"/><path class="tpbj3bcgj wm-s"/><path class="h4-fy_bad wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:kite"} {...others} />);
}

export default Component;
