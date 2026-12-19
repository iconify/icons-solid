import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lv-_d5b7i.css';
import '../../css/w/wvcbv69il.css';
import '../../css/e/e4_ovqbrh.css';
import '../../css/z/zlnomxbjq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lv-_d5b7i"/><path class="wvcbv69il"/><path class="e4_ovqbrh"/><path class="zlnomxbjq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:scissor-outline"} {...others} />);
}

export default Component;
