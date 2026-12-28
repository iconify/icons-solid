import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i4xydol5b.css';
import '../../css/c/c9yt0g5nq.css';
import '../../css/s/s1cizeb3z.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="i4xydol5b"/><path class="c9yt0g5nq"/><path class="s1cizeb3z"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ws-1x1"} {...others} />);
}

export default Component;
