import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mc-7ysbvl.css';
import '../../css/v/vu_c35_pv.css';
import '../../css/d/dxvkw6bxv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="mc-7ysbvl"/><path class="vu_c35_pv"/><path class="dxvkw6bxv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:mouse-pointer-duotone"} {...others} />);
}

export default Component;
