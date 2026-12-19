import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xnccu83zx.css';
import '../../css/q/q95jgzq_j.css';
import '../../css/q/qghk55nvb.css';
import '../../css/a/ackhehbmu.css';
import '../../css/q/qyzi0_f-z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xnccu83zx"/><path class="q95jgzq_j"/><path class="qghk55nvb"/><path class="ackhehbmu"/><path class="qyzi0_f-z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-2-bold"} {...others} />);
}

export default Component;
