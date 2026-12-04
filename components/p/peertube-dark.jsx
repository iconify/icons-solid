import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n55op_hzc.css';
import '../../css/r/raxry2s-d.css';
import '../../css/k/kko2tbc9a.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="n55op_hzc"/><path class="raxry2s-d"/><path class="kko2tbc9a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:peertube-dark"} {...others} />);
}

export default Component;
