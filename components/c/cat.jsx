import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ii8nppb4o.css';
import '../../css/j/j_ww7_b1e.css';
import '../../css/g/gtc4iceqv.css';
import '../../css/x/xltdvabpj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ii8nppb4o"/><circle class="j_ww7_b1e"/><circle class="gtc4iceqv"/><path class="xltdvabpj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cat"} {...others} />);
}

export default Component;
