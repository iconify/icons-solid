import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkaoz-ewz.css';
import '../../css/q/qgqm2kbgn.css';
import '../../css/c/c20v_3bah.css';
import '../../css/m/m4uzoyrvc.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/y/yoxborbpf.css';
import '../../css/l/lcnqkxb8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jkaoz-ewz"/><path class="qgqm2kbgn"/><path class="c20v_3bah"/><path class="m4uzoyrvc"/><g class="fj-6xh4wb"><path class="yoxborbpf"/><path class="lcnqkxb8x"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-edit-twotone"} {...others} />);
}

export default Component;
