import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/le_y9uf0g.css';
import '../../css/x/xxwsh5bhc.css';
import '../../css/z/ztwkw5bdy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="le_y9uf0g"/><path class="xxwsh5bhc"/><path class="ztwkw5bdy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:color-swatch-bulk"} {...others} />);
}

export default Component;
