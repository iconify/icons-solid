import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/agl_bzb7z.css';
import '../../css/x/x5ou84b_d.css';
import '../../css/m/mds7mnb2k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="agl_bzb7z"/><path class="x5ou84b_d"/><path class="mds7mnb2k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:leaf-bulk"} {...others} />);
}

export default Component;
