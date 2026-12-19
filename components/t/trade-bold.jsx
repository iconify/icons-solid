import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vevbb4xdo.css';
import '../../css/p/pa0bgj-em.css';
import '../../css/e/e7q50vbsx.css';
import '../../css/s/s10_f2bqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="vevbb4xdo"/><path class="pa0bgj-em"/><path class="e7q50vbsx"/><path class="s10_f2bqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trade-bold"} {...others} />);
}

export default Component;
