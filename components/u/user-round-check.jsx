import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/so03vvhto.css';
import '../../css/i/ihxuxwbul.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="so03vvhto wm-k"/><path class="ihxuxwbul wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:user-round-check"} {...others} />);
}

export default Component;
