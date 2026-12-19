import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q0sg9qblj.css';
import '../../css/h/h1b0y7bkh.css';
import '../../css/a/a1_t5109u.css';
import '../../css/b/bq7b8iwwr.css';
import '../../css/x/x_q7pcc2u.css';
import '../../css/u/uzzz1vbrq.css';
import '../../css/z/z_7w5pb7t.css';
import '../../css/q/qkwyobcsu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="q0sg9qblj"/><path class="h1b0y7bkh"/><path class="a1_t5109u"/><path class="bq7b8iwwr"/><path class="x_q7pcc2u"/><path class="uzzz1vbrq"/><path class="z_7w5pb7t"/><path class="qkwyobcsu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-bulk"} {...others} />);
}

export default Component;
