import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ugsmloa8q.css';
import '../../css/x/xs29a3bwf.css';
import '../../css/n/nby9rnbso.css';
import '../../css/e/ej98ckbbw.css';
import '../../css/h/hotsuxbbb.css';
import '../../css/y/ygz77gwzo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ugsmloa8q"/><path class="xs29a3bwf"/><path class="nby9rnbso"/><path class="ej98ckbbw"/><path class="hotsuxbbb"/><path class="ygz77gwzo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:radio-bulk"} {...others} />);
}

export default Component;
