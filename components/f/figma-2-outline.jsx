import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h6e9ixd0o.css';
import '../../css/p/p6072tb9r.css';
import '../../css/j/jm272eosa.css';
import '../../css/d/dt6xkj45f.css';
import '../../css/a/asxi5z9-g.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h6e9ixd0o"/><path class="p6072tb9r"/><path class="jm272eosa"/><path class="dt6xkj45f"/><path class="asxi5z9-g"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:figma-2-outline"} {...others} />);
}

export default Component;
