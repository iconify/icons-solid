import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u84pe6dwt.css';
import '../../css/j/jz65t0b1p.css';
import '../../css/b/blutu4esm.css';
import '../../css/p/p955g3biq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u84pe6dwt"/><path class="jz65t0b1p"/><circle class="blutu4esm"/><line x1="6.5" x2="4.5" y1="4.25" y2="4.75"/><path class="p955g3biq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ostrich"} {...others} />);
}

export default Component;
