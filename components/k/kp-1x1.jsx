import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/knqt3co0x.css';
import '../../css/p/puz9n3kgj.css';
import '../../css/y/ymjiys3nd.css';
import '../../css/h/hsv-i7bpn.css';
import '../../css/r/rcq_i7b1e.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="knqt3co0x"/><path class="puz9n3kgj"/><path class="ymjiys3nd"/><circle class="hsv-i7bpn"/><path class="rcq_i7b1e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:kp-1x1"} {...others} />);
}

export default Component;
