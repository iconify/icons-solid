import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rn5iie9lg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="rn5iie9lg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:emoji-eyes"} {...others} />);
}

export default Component;
