import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x1evjmb5x.css';
import '../../css/g/gkvi198sw.css';
import '../../css/e/evyb_jbbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x1evjmb5x"/><rect class="gkvi198sw"/><path class="evyb_jbbq"/><line x1="10.5" x2="6.5" y1="16.25" y2="16.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bunsen-burner"} {...others} />);
}

export default Component;
