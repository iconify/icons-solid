import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s0j2qkbvc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s0j2qkbvc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:elastic-stack-logo"} {...others} />);
}

export default Component;
