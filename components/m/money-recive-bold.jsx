import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u40h8qzwq.css';
import '../../css/l/lwmkraboy.css';
import '../../css/z/znnmh-4mn.css';
import '../../css/k/kqk_2lbob.css';
import '../../css/u/u2nj86-lr.css';
import '../../css/q/qwerqrvch.css';
import '../../css/d/djl_vzbmy.css';
import '../../css/s/seb3vwbru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="u40h8qzwq"/><path class="lwmkraboy"/><path class="znnmh-4mn"/><path class="kqk_2lbob"/><path class="u2nj86-lr"/><path class="qwerqrvch"/><path class="djl_vzbmy"/><path class="seb3vwbru"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-recive-bold"} {...others} />);
}

export default Component;
