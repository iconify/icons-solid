import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u31k43wmz.css';
import '../../css/f/fcijv68ut.css';
import '../../css/m/mgm2g-o1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u31k43wmz"/><path class="fcijv68ut"/><path class="mgm2g-o1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mail-forward"} {...others} />);
}

export default Component;
