import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w3ma2_bbe.css';
import '../../css/y/y0b1e7baq.css';
import '../../css/d/dkx0s93vi.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/n/nks7ho0yk.css';
import '../../css/s/sgkay8oxt.css';
import '../../css/r/r51_-tz8q.css';
import '../../css/o/owytj8w0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="w3ma2_bbe"/><path class="y0b1e7baq"/><path class="dkx0s93vi"/><path class="h7wqe9wcf"/><path class="nks7ho0yk"/><path class="sgkay8oxt"/><path class="r51_-tz8q"/><path class="owytj8w0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-change-broken"} {...others} />);
}

export default Component;
