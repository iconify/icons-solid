import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/umop0tbdx.css';
import '../../css/q/qg-dqbbcr.css';
import '../../css/i/ilcopfbyn.css';
import '../../css/m/mtotobtmq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="umop0tbdx"/><path class="qg-dqbbcr"/><path class="ilcopfbyn"/><path class="mtotobtmq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-4-broken"} {...others} />);
}

export default Component;
