import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kcgar2bmj.css';
import '../../css/c/cpcnp2b9c.css';
import '../../css/q/qjjdblbts.css';
import '../../css/h/hre1_1b1a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kcgar2bmj"/><path class="cpcnp2b9c"/><path class="qjjdblbts"/><path class="hre1_1b1a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-3-outline"} {...others} />);
}

export default Component;
