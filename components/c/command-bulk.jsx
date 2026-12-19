import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s1ybkfb5p.css';
import '../../css/w/wovgmsbig.css';
import '../../css/m/m_uwr6bsp.css';
import '../../css/m/m0z12w7nc.css';
import '../../css/e/ez4c289mz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="s1ybkfb5p"/><path class="wovgmsbig"/><path class="m_uwr6bsp"/><path class="m0z12w7nc"/><path class="ez4c289mz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:command-bulk"} {...others} />);
}

export default Component;
