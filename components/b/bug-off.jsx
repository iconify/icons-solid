import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/nlhvcwbvf.css';
import '../../css/r/r1d0d43bs.css';
import '../../css/g/glr8lbeom.css';
import '../../css/g/gd3hy2bpn.css';
import '../../css/t/t1vceybyw.css';
import '../../css/g/gztwp7btv.css';
import '../../css/q/qoyncybsp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="nlhvcwbvf"/><path class="r1d0d43bs"/><path class="glr8lbeom"/><path class="gd3hy2bpn"/><path class="t1vceybyw"/><path class="gztwp7btv"/><path class="qoyncybsp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:bug-off"} {...others} />);
}

export default Component;
