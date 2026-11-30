import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/peb-3bc7m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="peb-3bc7m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:remix-logo"} {...others} />);
}

export default Component;
