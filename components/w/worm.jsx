import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l8glvbb9n.css';
import '../../css/q/qg7lz38wy.css';
import '../../css/x/xzhh74tid.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l8glvbb9n wm-k"/><path class="qg7lz38wy wm-k"/><path class="wm-k xzhh74tid"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:worm"} {...others} />);
}

export default Component;
