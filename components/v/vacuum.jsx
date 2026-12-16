import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/hj5ss-v3d.css';
import '../../css/r/rcgrhkbvi.css';
import '../../css/v/vz3ulfwan.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="hj5ss-v3d"/><path class="rcgrhkbvi"/><path class="vz3ulfwan"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:vacuum"} {...others} />);
}

export default Component;
