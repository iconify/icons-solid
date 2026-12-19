import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/j/jy340_b8w.css';
import '../../css/t/trxxz0bto.css';
import '../../css/p/pdb40fbeb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="jy340_b8w"/><path class="trxxz0bto"/><path class="pdb40fbeb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:notification-twotone"} {...others} />);
}

export default Component;
