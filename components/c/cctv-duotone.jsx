import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aew6eellw.css';
import '../../css/o/oqdvbnbav.css';
import '../../css/h/h3nzbxbbp.css';
import '../../css/g/gflairbtv.css';
import '../../css/m/m5a5tobhk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="aew6eellw"/><path class="oqdvbnbav"/><path class="aew6eellw"/><path class="h3nzbxbbp"/><path class="gflairbtv"/><path class="m5a5tobhk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cctv-duotone"} {...others} />);
}

export default Component;
