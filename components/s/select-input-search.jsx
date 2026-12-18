import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s_w8h0pga.css';
import '../../css/m/mkbg-fb5w.css';
import '../../css/m/mieitetne.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s_w8h0pga"/><line x1="6" x2="10" y1="9" y2="9"/><path class="mkbg-fb5w"/><line x1="4.5" x2="11" y1="20.75" y2="20.75"/><path class="mieitetne"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:select-input-search"} {...others} />);
}

export default Component;
