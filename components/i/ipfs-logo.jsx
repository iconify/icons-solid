import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/np5oo6bvi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="np5oo6bvi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ipfs-logo"} {...others} />);
}

export default Component;
