import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ao_cbbbmt.css';
import '../../css/l/lyq4aubpg.css';
import '../../css/j/jm7g4tbqq.css';
import '../../css/t/tq1arj5dj.css';
import '../../css/o/o9llizbjx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ao_cbbbmt"/><path class="lyq4aubpg"/><path class="jm7g4tbqq"/><path class="tq1arj5dj"/><path class="o9llizbjx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-recive-outline"} {...others} />);
}

export default Component;
