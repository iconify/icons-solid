import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uhqmnbc9b.css';
import '../../css/c/crbsdq5tp.css';
import '../../css/i/ij_ahpbdc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uhqmnbc9b"/><path class="crbsdq5tp"/><line x1="13.25" x2="10.25" y1="10.75" y2="14"/><path class="ij_ahpbdc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:prescription-check"} {...others} />);
}

export default Component;
