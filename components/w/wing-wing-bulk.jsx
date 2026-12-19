import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ummrpi3_i.css';
import '../../css/g/gwe_ebcgl.css';
import '../../css/v/vozcesjlh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ummrpi3_i"/><path class="gwe_ebcgl"/><path class="vozcesjlh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wing-wing-bulk"} {...others} />);
}

export default Component;
