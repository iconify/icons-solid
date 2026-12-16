import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e_2odb3jo.css';
import '../../css/h/h2k70yp9k.css';
import '../../css/s/s3gtnacfn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e_2odb3jo"/><path class="h2k70yp9k wm-a"/><path class="s3gtnacfn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:volcano-duo"} {...others} />);
}

export default Component;
