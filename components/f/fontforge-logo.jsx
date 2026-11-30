import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fs31r2p4r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fs31r2p4r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fontforge-logo"} {...others} />);
}

export default Component;
