import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x7o1r2b7j.css';
import '../../css/m/mrlsfmblc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x7o1r2b7j"/><rect class="mrlsfmblc"/><line x1="7" x2="17" y1="11.5" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:thermos"} {...others} />);
}

export default Component;
