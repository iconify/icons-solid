import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b1-ok5bzt.css';
import '../../css/g/g1b3l2bfw.css';
import '../../css/d/d-r-ufb-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b1-ok5bzt"/><path class="g1b3l2bfw wm-a"/><path class="d-r-ufb-w wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hospital-bed"} {...others} />);
}

export default Component;
