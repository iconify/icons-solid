import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o43klu6po.css';
import '../../css/n/noboa1m5o.css';
import '../../css/u/ucwx-eb5j.css';
import '../../css/l/lf8zaq_2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o43klu6po"/><path class="noboa1m5o"/><path class="ucwx-eb5j"/><path class="lf8zaq_2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-cancer"} {...others} />);
}

export default Component;
