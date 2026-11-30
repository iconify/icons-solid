import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/iw1a66hbf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="iw1a66hbf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:solid-logo-filled"} {...others} />);
}

export default Component;
