import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/onleaxfnv.css';
import '../../css/o/o5v_7f8kz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="onleaxfnv"/><circle class="o5v_7f8kz"/><line x1="14.5" x2="14.5" y1="6" y2="11.5"/><line x1="18" x2="18" y1="8.5" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-ok"} {...others} />);
}

export default Component;
