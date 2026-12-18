import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kncb5xbva.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kncb5xbva"/><line x1="9.78" x2="13.38" y1="10.62" y2="14.22"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:forceps"} {...others} />);
}

export default Component;
