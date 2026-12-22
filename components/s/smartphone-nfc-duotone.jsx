import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xls0r_81i.css';
import '../../css/h/hx7pcrbbz.css';
import '../../css/q/q9-oiab3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="xls0r_81i"/><path class="hx7pcrbbz"/><path class="q9-oiab3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:smartphone-nfc-duotone"} {...others} />);
}

export default Component;
