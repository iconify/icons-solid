import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/bupkoxb5n.css';
import '../../css/k/k-0tbm1qn.css';
import '../../css/s/szn1zqagl.css';
import '../../css/b/boq1gybhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="bupkoxb5n"/><path class="k-0tbm1qn"/><path class="szn1zqagl"/><path class="boq1gybhb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:pickaxe"} {...others} />);
}

export default Component;
