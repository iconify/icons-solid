import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hy91rsb3f.css';
import '../../css/h/hbsic7bel.css';
import '../../css/t/trpsd-brt.css';
import '../../css/f/fyuqfubla.css';
import '../../css/k/kdlqg094d.css';
import '../../css/u/u3uj1rahn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hy91rsb3f"/><path class="hbsic7bel"/><path class="trpsd-brt"/><path class="fyuqfubla"/><path class="kdlqg094d"/><path class="u3uj1rahn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:message-search-outline"} {...others} />);
}

export default Component;
