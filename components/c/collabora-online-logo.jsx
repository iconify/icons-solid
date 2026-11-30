import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/pe5k7pbxf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="pe5k7pbxf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:collabora-online-logo"} {...others} />);
}

export default Component;
