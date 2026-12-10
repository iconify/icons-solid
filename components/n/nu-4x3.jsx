import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n-qj9udtx.css';
import '../../css/y/ymljeobsu.css';
import '../../css/k/k_cydbosl.css';
import '../../css/u/ug9ja_b7x.css';
import '../../css/r/rohv827mh.css';
import '../../css/b/b-4su3blj.css';
import '../../css/s/skl1y5-uy.css';
import '../../css/q/qycwxxgrx.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="n-qj9udtx"/><path class="ymljeobsu"/><path class="k_cydbosl"/><path class="ug9ja_b7x"/><path class="rohv827mh"/><path class="b-4su3blj"/><circle class="skl1y5-uy"/><path class="qycwxxgrx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:nu-4x3"} {...others} />);
}

export default Component;
