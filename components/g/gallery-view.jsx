import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t9gnu4cam.css';
import '../../css/d/d2fx0vbxc.css';
import '../../css/w/wysydiimt.css';
import '../../css/v/vhjch7bzo.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="t9gnu4cam"/><path class="d2fx0vbxc"/><path class="wysydiimt"/><path class="vhjch7bzo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:gallery-view"} {...others} />);
}

export default Component;
