import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qhf7gtswu.css';
import '../../css/e/etci6mbvr.css';
import '../../css/q/qk2q5zbzh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qhf7gtswu"/><path class="etci6mbvr"/><path class="qk2q5zbzh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:calendar-rss-filled"} {...others} />);
}

export default Component;
