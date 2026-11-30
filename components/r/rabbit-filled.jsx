import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/e/eusb9eb-b.css';
import '../../css/b/bsu3wtblt.css';
import '../../css/l/lvti_acay.css';
import '../../css/p/pi8901bqe.css';
import '../../css/g/gadday9bn.css';
import '../../css/b/bqq16114t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGuI0mMd1V" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="eusb9eb-b"/><path class="bsu3wtblt"/></mask><g mask="url(#SVGuI0mMd1V)"><path class="lvti_acay"/></g><path class="pi8901bqe"/><path class="gadday9bn"/><path class="bqq16114t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rabbit-filled"} {...others} />);
}

export default Component;
