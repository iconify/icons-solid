import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w911r0bgs.css';
import '../../css/d/du9_k7b_y.css';
import '../../css/p/pk2m637zf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="w911r0bgs"/><path class="du9_k7b_y"/><path class="pk2m637zf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:hard-drive-upload-duotone"} {...others} />);
}

export default Component;
