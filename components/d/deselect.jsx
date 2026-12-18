import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v3nd0i4qr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v3nd0i4qr"/><line x1="10.5" x2="13.5" y1="3.5" y2="3.5"/><line x1="20.5" x2="20.5" y1="10.5" y2="13.5"/><line x1="10.5" x2="13.5" y1="20.5" y2="20.5"/><line x1="3.5" x2="3.5" y1="10.5" y2="13.5"/><line x1="9" x2="15" y1="9" y2="15"/><line x1="15" x2="9" y1="9" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:deselect"} {...others} />);
}

export default Component;
