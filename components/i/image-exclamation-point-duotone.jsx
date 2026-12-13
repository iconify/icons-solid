import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gxp8_jc5b.css';
import '../../css/h/hu78kul4p.css';
import '../../css/f/fe81k0bsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="gxp8_jc5b"/><path class="hu78kul4p"/><path class="fe81k0bsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:image-exclamation-point-duotone"} {...others} />);
}

export default Component;
