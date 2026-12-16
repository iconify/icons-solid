import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bgvu18giz.css';
import '../../css/v/v-z_myb0r.css';
import '../../css/m/m-ew2bbed.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="bgvu18giz"/><path class="v-z_myb0r"/><path class="m-ew2bbed"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:smartphone-lock"} {...others} />);
}

export default Component;
