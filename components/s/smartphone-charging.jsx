import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h0j3z-_az.css';
import '../../css/m/m3poykbwu.css';
import '../../css/p/p64ci0bcq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="h0j3z-_az"/><path class="m3poykbwu"/><path class="p64ci0bcq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:smartphone-charging"} {...others} />);
}

export default Component;
