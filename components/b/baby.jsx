import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tl26edbpj.css';
import '../../css/v/vt7otkb4d.css';
import '../../css/k/kji2bhbmy.css';
import '../../css/r/rqnq57ujo.css';
import '../../css/d/dq9b1qn9d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="tl26edbpj"/><path class="vt7otkb4d"/><circle class="kji2bhbmy"/><circle class="rqnq57ujo"/><path class="dq9b1qn9d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:baby"} {...others} />);
}

export default Component;
