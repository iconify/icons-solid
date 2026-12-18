import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x9xjeq1fn.css';
import '../../css/c/cm8pgab5i.css';
import '../../css/y/yzp7_2b0h.css';
import '../../css/b/b07t9ub7z.css';
import '../../css/q/qck4dgbph.css';
import '../../css/d/d9zs2u-qy.css';
import '../../css/t/ttzdmhbok.css';
import '../../css/r/r0hta32nd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x9xjeq1fn"/><circle class="cm8pgab5i"/><circle class="yzp7_2b0h"/><circle class="b07t9ub7z"/><circle class="qck4dgbph"/><circle class="d9zs2u-qy"/><circle class="ttzdmhbok"/><circle class="r0hta32nd"/><line x1="12" x2="12" y1="17.75" y2="21.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ev-plug"} {...others} />);
}

export default Component;
