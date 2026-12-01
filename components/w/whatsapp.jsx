import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j1qz2s_0a.css';
import '../../css/b/botv2ubel.css';

const viewBox = {"width":720,"height":720};
const content = `<path class="j1qz2s_0a"/><path class="botv2ubel cls-1"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg:whatsapp"} {...others} />);
}

export default Component;
