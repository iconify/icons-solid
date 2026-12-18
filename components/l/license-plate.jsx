import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ebpr96rdy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ebpr96rdy"/><line x1="6.75" x2="6.75" y1="6.5" y2="17.5"/><line x1="9.75" x2="13" y1="12" y2="12"/><line x1="15" x2="18.25" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:license-plate"} {...others} />);
}

export default Component;
