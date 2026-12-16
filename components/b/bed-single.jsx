import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/b/bm0st6bzb.css';
import '../../css/w/wd-_c3_wb.css';
import '../../css/k/k1ipb6u8u.css';
import '../../css/r/r8mvw4b1r.css';
import '../../css/o/o_p-meb0w.css';
import '../../css/i/i-azur8pj.css';
import '../../css/h/homoa0bxh.css';
import '../../css/k/kr9zhmbpp.css';
import '../../css/h/hiyxnqb4e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="bm0st6bzb wm-shadow"/><path class="wd-_c3_wb"/><path class="k1ipb6u8u"/><path class="r8mvw4b1r"/><path class="o_p-meb0w"/><path class="i-azur8pj"/><path class="homoa0bxh"/><path class="kr9zhmbpp wm-shine"/><path class="hiyxnqb4e wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:bed-single"} {...others} />);
}

export default Component;
