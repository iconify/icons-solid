import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/ny7p50b8p.css';
import '../../css/d/dblaxgbuz.css';
import '../../css/n/num7a6bwg.css';
import '../../css/r/rmccdy1jv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ny7p50b8p"/><path class="dblaxgbuz"/><path class="num7a6bwg"/><path class="rmccdy1jv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:judge-bulk"} {...others} />);
}

export default Component;
