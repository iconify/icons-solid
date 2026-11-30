import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rulgarp0e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rulgarp0e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:metasploit-logo"} {...others} />);
}

export default Component;
