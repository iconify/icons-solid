import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zv3smuhsk.css';
import '../../css/o/o89dyubkw.css';
import '../../css/e/eoxse0buv.css';
import '../../css/a/azxhc65tg.css';
import '../../css/a/a1k7d7b5r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zv3smuhsk"/><path class="o89dyubkw"/><path class="eoxse0buv"/><path class="azxhc65tg"/><path class="a1k7d7b5r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-2-outline"} {...others} />);
}

export default Component;
