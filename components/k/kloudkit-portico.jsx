import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oag81-i7o.css';
import '../../css/v/vc6i12bmr.css';
import '../../css/e/ep0vsccwq.css';
import '../../css/k/ksowxyhwi.css';
import '../../css/c/c3-ohbegc.css';
import '../../css/t/t91mlswte.css';
import '../../css/i/ia1twxnoj.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="oag81-i7o"/><path class="vc6i12bmr"/><path class="ep0vsccwq"/><path class="ksowxyhwi"/><path class="c3-ohbegc"/><path class="t91mlswte"/><path class="ia1twxnoj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:kloudkit-portico"} {...others} />);
}

export default Component;
