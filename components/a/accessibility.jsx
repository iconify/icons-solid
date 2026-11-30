import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v-tmo4bdx.css';
import '../../css/x/x67g_fune.css';
import '../../css/r/rxwa0m84a.css';
import '../../css/q/qiwh00bql.css';
import '../../css/a/aim0ujbji.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v-tmo4bdx"/><path class="x67g_fune"/><path class="rxwa0m84a"/><path class="qiwh00bql"/><path class="aim0ujbji"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:accessibility"} {...others} />);
}

export default Component;
