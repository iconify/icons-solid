import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/d/dirljjeiy.css';
import '../../css/k/kvocpgb7m.css';
import '../../css/j/j5zgzdbxh.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="dirljjeiy"/><path class="kvocpgb7m"/><path class="j5zgzdbxh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:play-pause"} {...others} />);
}

export default Component;
