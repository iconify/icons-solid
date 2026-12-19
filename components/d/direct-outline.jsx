import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/v/v6o7srbim.css';
import '../../css/p/pmw_t4d2i.css';
import '../../css/l/lx0p0pgwd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="v6o7srbim"/><path class="pmw_t4d2i"/><path class="lx0p0pgwd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:direct-outline"} {...others} />);
}

export default Component;
