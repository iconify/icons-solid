import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t88z8mbby.css';
import '../../css/u/u6yp9sbht.css';
import '../../css/k/kzij5__dv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="t88z8mbby"/><path class="u6yp9sbht"/><line x1="13.75" x2="16.5" y1="8.5" y2="4.75"/><path class="kzij5__dv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:statue"} {...others} />);
}

export default Component;
