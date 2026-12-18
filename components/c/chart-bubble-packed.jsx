import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c05bm7a3r.css';
import '../../css/b/beq_y0bgq.css';
import '../../css/u/u3-mtjbqt.css';
import '../../css/r/rj3nvnbvq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="c05bm7a3r"/><circle class="beq_y0bgq"/><circle class="u3-mtjbqt"/><circle class="rj3nvnbvq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-bubble-packed"} {...others} />);
}

export default Component;
