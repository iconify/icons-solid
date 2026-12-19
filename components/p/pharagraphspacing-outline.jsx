import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zg0w87blo.css';
import '../../css/o/oowtj2f-e.css';
import '../../css/d/dk71nilir.css';
import '../../css/j/jcvf6ybpp.css';
import '../../css/o/oq9r76paj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zg0w87blo"/><path class="oowtj2f-e"/><path class="dk71nilir"/><path class="jcvf6ybpp"/><path class="oq9r76paj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pharagraphspacing-outline"} {...others} />);
}

export default Component;
