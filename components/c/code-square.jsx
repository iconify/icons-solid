import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/p/p1y900bpy.css';
import '../../css/w/wsx-phbvg.css';
import '../../css/z/zrc_zih3j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="sul8xtbfm"/><path class="p1y900bpy"/><path class="wsx-phbvg"/><path class="zrc_zih3j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:code-square"} {...others} />);
}

export default Component;
