import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rojfowbyv.css';
import '../../css/u/uzdxcfz-k.css';
import '../../css/o/osd9xnbqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="rojfowbyv"/><path class="uzdxcfz-k"/><path class="osd9xnbqq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:more-twotone"} {...others} />);
}

export default Component;
