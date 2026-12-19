import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v-1uzebju.css';
import '../../css/l/lxmcq5bql.css';
import '../../css/i/i8c5o93fr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="v-1uzebju"/><path class="lxmcq5bql"/><path class="i8c5o93fr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:edit-2-bulk"} {...others} />);
}

export default Component;
