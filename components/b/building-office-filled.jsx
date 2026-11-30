import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w01_jhbga.css';
import '../../css/j/j8f0m9ozz.css';
import '../../css/z/z1zq-tbxn.css';
import '../../css/z/zh9z97bjc.css';
import '../../css/t/tj1ps60ki.css';
import '../../css/p/ptb5zkbga.css';
import '../../css/s/s721l-b7y.css';
import '../../css/m/mdljywbof.css';
import '../../css/d/dcy8-abot.css';
import '../../css/s/so74y0byz.css';
import '../../css/w/w419hbcof.css';
import '../../css/a/aehrlhbbr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGPZiuBcWz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w01_jhbga"/><path class="j8f0m9ozz"/><path class="z1zq-tbxn"/><path class="zh9z97bjc"/><path class="tj1ps60ki"/><path class="ptb5zkbga"/><path class="s721l-b7y"/><path class="mdljywbof"/><path class="dcy8-abot"/><path class="so74y0byz"/></mask><g mask="url(#SVGPZiuBcWz)"><path class="w419hbcof"/><path class="aehrlhbbr"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:building-office-filled"} {...others} />);
}

export default Component;
