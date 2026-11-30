import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mno6fy0-l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mno6fy0-l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:google-pub-sub-logo"} {...others} />);
}

export default Component;
