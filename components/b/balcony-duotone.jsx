import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b_vq_roon.css';
import '../../css/k/k0tjsnb3i.css';
import '../../css/p/ppk7hob6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="b_vq_roon"/><path class="k0tjsnb3i"/><path class="ppk7hob6h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:balcony-duotone"} {...others} />);
}

export default Component;
