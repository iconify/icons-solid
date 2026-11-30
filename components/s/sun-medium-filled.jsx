import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/c/c-is5pb0b.css';
import '../../css/m/m0a9l0otj.css';
import '../../css/w/wd2h-vusg.css';
import '../../css/w/w7j8_bchm.css';
import '../../css/a/a1flyrnqs.css';
import '../../css/c/cvxfo6b8d.css';
import '../../css/f/foqjuk41i.css';
import '../../css/j/j5unpvbrd.css';
import '../../css/j/jc7jwgblj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGMORIJc0s" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c-is5pb0b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m0a9l0otj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wd2h-vusg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w7j8_bchm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a1flyrnqs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cvxfo6b8d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="foqjuk41i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j5unpvbrd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jc7jwgblj"/></g></mask><rect mask="url(#SVGMORIJc0s)" class="qarlowbia"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sun-medium-filled"} {...others} />);
}

export default Component;
