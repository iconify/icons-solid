import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/v/vvzek9baq.css';
import '../../css/h/h1ts39bqk.css';
import '../../css/j/j3-crg4ji.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="boz1ay-3b"/><path class="vvzek9baq"/><path class="h1ts39bqk"/><path class="j3-crg4ji"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-chart-column-increasing-duotone"} {...others} />);
}

export default Component;
