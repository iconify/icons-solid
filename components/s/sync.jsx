import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jxs4a68hc.css';
import '../../css/y/yfi8_rb2h.css';
import '../../css/r/r7hjjjoeh.css';
import '../../css/n/nih33cczs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jxs4a68hc"/><path class="yfi8_rb2h"/><path class="r7hjjjoeh"/><path class="nih33cczs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sync"} {...others} />);
}

export default Component;
