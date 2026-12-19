import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bvbklyb4l.css';
import '../../css/a/a8a5l47cl.css';
import '../../css/j/jxffxzuix.css';
import '../../css/e/ez8t83b4o.css';
import '../../css/f/fnc1jbcaz.css';
import '../../css/n/nkjbodbaq.css';
import '../../css/f/f5csyc6_p.css';
import '../../css/y/yhfsi2bhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bvbklyb4l"/><path class="a8a5l47cl"/><path class="jxffxzuix"/><path class="ez8t83b4o"/><path class="fnc1jbcaz"/><path class="nkjbodbaq"/><path class="f5csyc6_p"/><path class="yhfsi2bhb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slack-bold"} {...others} />);
}

export default Component;
