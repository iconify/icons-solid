import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yd3cikbyy.css';
import '../../css/r/rhhixjmuo.css';
import '../../css/h/h9jbiibww.css';
import '../../css/r/rz3pzjbbi.css';
import '../../css/h/h7_5brl9c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="yd3cikbyy"/><path class="rhhixjmuo"/><path class="h9jbiibww"/><path class="rz3pzjbbi"/><path class="h7_5brl9c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:play-add-outline"} {...others} />);
}

export default Component;
