import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/va1g_ebkm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="va1g_ebkm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:xda-developers-logo-filled"} {...others} />);
}

export default Component;
