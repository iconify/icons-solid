import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4iqlcc_b.css';
import '../../css/c/ccl4j996p.css';
import '../../css/z/zx2ofzb2s.css';
import '../../css/d/d5so2rb3x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u4iqlcc_b"/><path class="ccl4j996p"/><circle class="zx2ofzb2s"/><circle class="d5so2rb3x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:walrus"} {...others} />);
}

export default Component;
