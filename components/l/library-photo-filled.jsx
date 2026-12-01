import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jxg6z63sx.css';
import '../../css/u/u5f4ubbnj.css';
import '../../css/o/ozlvp0pyr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jxg6z63sx"/><path class="u5f4ubbnj"/><path class="ozlvp0pyr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:library-photo-filled"} {...others} />);
}

export default Component;
