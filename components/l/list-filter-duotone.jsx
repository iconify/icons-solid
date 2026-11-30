import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qmx4psn2c.css';
import '../../css/e/eei7yacpc.css';
import '../../css/h/hz4shobgk.css';
import '../../css/x/xf07dvr8m.css';
import '../../css/v/vslz5yb3q.css';
import '../../css/e/eob2zbc5p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qmx4psn2c"/><path class="eei7yacpc"/><path class="hz4shobgk"/><path class="xf07dvr8m"/><path class="vslz5yb3q"/><path class="eob2zbc5p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-filter-duotone"} {...others} />);
}

export default Component;
