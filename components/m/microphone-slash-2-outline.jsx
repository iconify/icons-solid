import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/egsrqh77k.css';
import '../../css/q/qit_5p52f.css';
import '../../css/x/xspes4f7h.css';
import '../../css/p/p7k59n-gy.css';
import '../../css/y/y586oxbud.css';
import '../../css/t/t4skigbzh.css';
import '../../css/a/axpk68-xk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="egsrqh77k"/><path class="qit_5p52f"/><path class="xspes4f7h"/><path class="p7k59n-gy"/><path class="y586oxbud"/><path class="t4skigbzh"/><path class="axpk68-xk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-slash-2-outline"} {...others} />);
}

export default Component;
