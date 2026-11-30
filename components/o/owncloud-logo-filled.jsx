import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lo8x5g_nw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lo8x5g_nw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:owncloud-logo-filled"} {...others} />);
}

export default Component;
