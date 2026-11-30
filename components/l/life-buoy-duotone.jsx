import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/k/kpp5tzg9h.css';
import '../../css/i/i10dcobhk.css';
import '../../css/d/dq4_0mb0q.css';
import '../../css/q/q05o4mblh.css';
import '../../css/c/c-is5pb0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="n1xnc4fyw"/><path class="kpp5tzg9h"/><path class="i10dcobhk"/><path class="dq4_0mb0q"/><path class="q05o4mblh"/><path class="c-is5pb0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:life-buoy-duotone"} {...others} />);
}

export default Component;
