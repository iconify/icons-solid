import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/efwu-jn2s.css';
import '../../css/j/jk_ywzbff.css';
import '../../css/b/bjb4r6i4q.css';
import '../../css/x/xnwp-xx6w.css';
import '../../css/m/mv9lg_b2e.css';
import '../../css/i/ij94u5hvu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="efwu-jn2s"/><path class="jk_ywzbff"/><path class="bjb4r6i4q"/><path class="xnwp-xx6w"/><path class="mv9lg_b2e"/><path class="ij94u5hvu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:x-line-top-duotone"} {...others} />);
}

export default Component;
