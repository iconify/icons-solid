import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g-v6jacxt.css';
import '../../css/a/azse1rbxu.css';
import '../../css/d/dd54z7b4k.css';
import '../../css/y/y0mr8589j.css';
import '../../css/b/b28j7d80q.css';
import '../../css/x/xi9xveb-j.css';
import '../../css/i/ifvjimbdn.css';
import '../../css/q/qt9ikc9is.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g-v6jacxt"/><path class="azse1rbxu"/><path class="dd54z7b4k"/><path class="y0mr8589j"/><path class="b28j7d80q"/><path class="xi9xveb-j"/><path class="ifvjimbdn"/><path class="qt9ikc9is"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calculator-outline"} {...others} />);
}

export default Component;
