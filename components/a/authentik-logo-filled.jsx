import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/on5-k1b2w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="on5-k1b2w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:authentik-logo-filled"} {...others} />);
}

export default Component;
