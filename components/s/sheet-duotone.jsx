import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/n/n81b6abww.css';
import '../../css/k/ktrqk3b9j.css';
import '../../css/j/jou4dqbrm.css';
import '../../css/g/gkzwtg55q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="n81b6abww"/><path class="ktrqk3b9j"/><path class="jou4dqbrm"/><path class="gkzwtg55q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sheet-duotone"} {...others} />);
}

export default Component;
