import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/asxa1kb_x.css';
import '../../css/r/rb4--xs-s.css';
import '../../css/v/v-m40j5_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="asxa1kb_x"/><path class="rb4--xs-s"/><path class="v-m40j5_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:settings-bulk"} {...others} />);
}

export default Component;
