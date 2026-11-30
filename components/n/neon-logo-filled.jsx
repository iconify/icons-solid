import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hxc4q7bba.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hxc4q7bba"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:neon-logo-filled"} {...others} />);
}

export default Component;
