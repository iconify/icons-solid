import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ad79hnbwl.css';
import '../../css/d/dbeyf9ppj.css';
import '../../css/r/rvp-jexhi.css';
import '../../css/z/znnmh-4mn.css';
import '../../css/k/kqk_2lbob.css';
import '../../css/u/u2nj86-lr.css';
import '../../css/i/i2ol32bly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ad79hnbwl"/><path class="dbeyf9ppj"/><path class="rvp-jexhi"/><path class="znnmh-4mn"/><path class="kqk_2lbob"/><path class="u2nj86-lr"/><path class="i2ol32bly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-recive-bulk"} {...others} />);
}

export default Component;
