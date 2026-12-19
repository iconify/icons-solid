import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x_sv5b0le.css';
import '../../css/m/muh2glplc.css';
import '../../css/z/zwdnbt15a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x_sv5b0le"/><path class="muh2glplc"/><path class="zwdnbt15a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:vibe-vibe-outline"} {...others} />);
}

export default Component;
