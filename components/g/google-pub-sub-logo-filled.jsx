import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/twldcl8gl.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="twldcl8gl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:google-pub-sub-logo-filled"} {...others} />);
}

export default Component;
