import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/j/j835zw5-z.css';
import '../../css/q/q7kpryb3v.css';
import '../../css/t/trv0o5fml.css';
import '../../css/u/ubjz53kpd.css';
import '../../css/z/zuckx0bfe.css';
import '../../css/q/qotjdbeyj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="a8cyhwbdj"/><path class="j835zw5-z"/><path class="q7kpryb3v"/><path class="trv0o5fml"/><path class="ubjz53kpd"/><path class="zuckx0bfe"/><path class="qotjdbeyj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-range-duotone"} {...others} />);
}

export default Component;
