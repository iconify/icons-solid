import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/ij3mhdcrd.css';
import '../../css/o/o7lzgpb3c.css';
import '../../css/g/gxhlpnb4p.css';
import '../../css/m/msw4csbjg.css';
import '../../css/z/zpdcp1b4a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ij3mhdcrd"/><path class="o7lzgpb3c"/></g><path class="gxhlpnb4p"/><path class="msw4csbjg"/><path class="zpdcp1b4a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forbidden-2-duotone"} {...others} />);
}

export default Component;
