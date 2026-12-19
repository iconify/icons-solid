import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wi8h1zbdu.css';
import '../../css/r/r_c80tb0d.css';
import '../../css/q/qgwaaqqva.css';
import '../../css/k/kcgar2bmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wi8h1zbdu"/><path class="r_c80tb0d"/><path class="qgwaaqqva"/><path class="kcgar2bmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-3-bulk"} {...others} />);
}

export default Component;
