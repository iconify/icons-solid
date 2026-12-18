import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sen4-jebu.css';
import '../../css/o/o9bigiq7j.css';
import '../../css/l/lktg0g8-h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="sen4-jebu"/><path class="o9bigiq7j"/><line x1="7.5" x2="10" y1="17.75" y2="17.75"/><path class="lktg0g8-h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mobile-payment"} {...others} />);
}

export default Component;
