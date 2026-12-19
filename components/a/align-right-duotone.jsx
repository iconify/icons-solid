import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fgi7fjyfa.css';
import '../../css/s/sipycabxv.css';
import '../../css/f/fixxy4gyt.css';
import '../../css/o/oed00irir.css';
import '../../css/n/nrqt6wfjg.css';
import '../../css/j/jjr4lrbrh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fgi7fjyfa"/><path class="sipycabxv"/><path class="fixxy4gyt"/></g><path class="oed00irir"/><path class="nrqt6wfjg"/><path class="jjr4lrbrh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-right-duotone"} {...others} />);
}

export default Component;
