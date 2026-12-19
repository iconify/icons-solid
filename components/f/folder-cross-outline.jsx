import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fkuxz4bxb.css';
import '../../css/z/zcuuuwb3b.css';
import '../../css/d/dtglbib6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fkuxz4bxb"/><path class="zcuuuwb3b"/><path class="dtglbib6d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:folder-cross-outline"} {...others} />);
}

export default Component;
