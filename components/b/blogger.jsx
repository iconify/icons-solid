import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/j1i-twxii.css';
import '../../css/f/fkyogq_hp.css';
import '../../css/q/qor3-3yfv.css';
import '../../css/f/finqymbdi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="j1i-twxii"/><path class="fkyogq_hp"/><path class="qor3-3yfv"/><path class="finqymbdi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blogger"} {...others} />);
}

export default Component;
