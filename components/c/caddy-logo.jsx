import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nue_lrb1h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nue_lrb1h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:caddy-logo"} {...others} />);
}

export default Component;
