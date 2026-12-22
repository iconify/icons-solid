import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iatdaz3kn.css';
import '../../css/n/nsdazjw0v.css';
import '../../css/y/y0ktji8za.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="iatdaz3kn"/><path class="nsdazjw0v"/><path class="y0ktji8za"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:barrel-duotone"} {...others} />);
}

export default Component;
