import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jsnicrbst.css';
import '../../css/o/opba36g8g.css';
import '../../css/g/gxzlz_iea.css';
import '../../css/e/ef2tcubef.css';
import '../../css/l/lhlq08bks.css';
import '../../css/o/oybuotbgh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="jsnicrbst wm-shadow"/><path class="opba36g8g"/><path class="gxzlz_iea"/><path class="ef2tcubef"/><path class="lhlq08bks"/><path class="oybuotbgh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:arrow-big-down"} {...others} />);
}

export default Component;
