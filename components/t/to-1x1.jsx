import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/miusgdbpn.css';
import '../../css/k/knbuq-bcp.css';
import '../../css/e/e4zqaibmk.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="miusgdbpn"/><path class="knbuq-bcp"/><path class="e4zqaibmk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:to-1x1"} {...others} />);
}

export default Component;
