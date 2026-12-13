import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wdkjl8_-p.css';
import '../../css/l/l4z80lbsv.css';
import '../../css/v/vaqt0isdy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wdkjl8_-p"/><path class="l4z80lbsv"/><path class="vaqt0isdy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:volcano-duotone"} {...others} />);
}

export default Component;
