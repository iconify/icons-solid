import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bo194_vmi.css';
import '../../css/q/qn5pn9o9t.css';
import '../../css/p/pxjisubfp.css';
import '../../css/b/bnrcx6buv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="bo194_vmi"/><path class="qn5pn9o9t"/><circle class="pxjisubfp"/><path class="bnrcx6buv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:video-call"} {...others} />);
}

export default Component;
