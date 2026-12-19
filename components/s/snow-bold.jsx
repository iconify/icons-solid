import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tk0qy2bef.css';
import '../../css/p/pmkmriynz.css';
import '../../css/z/z1h90_ckz.css';
import '../../css/z/zl4bpvilk.css';
import '../../css/h/h4n5phbme.css';
import '../../css/n/nzpylpbjf.css';
import '../../css/n/nx3hk3bge.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tk0qy2bef"/><path class="pmkmriynz"/><path class="z1h90_ckz"/><path class="zl4bpvilk"/><path class="h4n5phbme"/><path class="nzpylpbjf"/><path class="nx3hk3bge"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:snow-bold"} {...others} />);
}

export default Component;
