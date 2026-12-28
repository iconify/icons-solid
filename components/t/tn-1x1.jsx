import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/srq6p5b9s.css';
import '../../css/w/w0dob_b-r.css';
import '../../css/z/z3l6-lboi.css';
import '../../css/m/m3zoo6n_o.css';
import '../../css/r/r4y65bc8f.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="srq6p5b9s"/><circle class="w0dob_b-r"/><circle class="z3l6-lboi"/><circle class="m3zoo6n_o"/><path class="r4y65bc8f"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tn-1x1"} {...others} />);
}

export default Component;
