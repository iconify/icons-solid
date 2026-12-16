import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xakqzkb7p.css';
import '../../css/z/zn8s27bmq.css';
import '../../css/d/dodffeh_e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-k xakqzkb7p"/><path class="wm-a zn8s27bmq"/><path class="dodffeh_e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:tablet-smartphone"} {...others} />);
}

export default Component;
