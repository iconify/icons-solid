import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rprn-zbmj.css';
import '../../css/m/m-4bj4bxh.css';
import '../../css/d/dv5pw8bok.css';
import '../../css/d/dywotctnx.css';
import '../../css/o/ojjo8rbew.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rprn-zbmj"/><path class="m-4bj4bxh"/><path class="dv5pw8bok"/><path class="dywotctnx"/><path class="ojjo8rbew"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:3d-cube-scan-bulk"} {...others} />);
}

export default Component;
