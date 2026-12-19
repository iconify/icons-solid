import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a-4qp_4ap.css';
import '../../css/f/fpx4zcb4y.css';
import '../../css/q/qk74oyv-z.css';
import '../../css/c/cvhmppbzc.css';
import '../../css/z/zy4y3inse.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="a-4qp_4ap"/><path class="fpx4zcb4y"/><path class="qk74oyv-z"/><path class="cvhmppbzc"/><path class="zy4y3inse"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-send-outline"} {...others} />);
}

export default Component;
