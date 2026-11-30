import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/q/q7kpryb3v.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/j/j835zw5-z.css';
import '../../css/a/aj1bdni7d.css';
import '../../css/g/gjjx1zbjy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="q7kpryb3v"/><path class="a8cyhwbdj"/><path class="irrffbcbq"/><path class="j835zw5-z"/><path class="aj1bdni7d"/><path class="gjjx1zbjy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-x-duotone"} {...others} />);
}

export default Component;
