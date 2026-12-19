import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yvy3_0t4i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yvy3_0t4i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:emoji-sweat"} {...others} />);
}

export default Component;
