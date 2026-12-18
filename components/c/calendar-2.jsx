import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/ror03ybey.css';
import '../../css/o/o3xllubzx.css';
import '../../css/h/h032vn8-a.css';
import '../../css/t/txywr7wob.css';
import '../../css/q/qx0_j3btd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="ror03ybey"/><path class="o3xllubzx"/><path class="h032vn8-a"/><path class="txywr7wob"/><path class="qx0_j3btd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:calendar-2"} {...others} />);
}

export default Component;
