import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s7fm6v9ql.css';
import '../../css/b/bdr-79b_i.css';
import '../../css/n/nj979co6x.css';
import '../../css/v/v2zw-ob2i.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="s7fm6v9ql"/><path class="bdr-79b_i"/><path class="nj979co6x"/><path class="v2zw-ob2i"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:quote-up-circle-outline"} {...others} />);
}

export default Component;
