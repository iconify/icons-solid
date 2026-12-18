import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g_o7lpb1o.css';
import '../../css/c/clsz8j5oe.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g_o7lpb1o"/><path class="clsz8j5oe"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:link-slant-duo-stroke"} {...others} />);
}

export default Component;
