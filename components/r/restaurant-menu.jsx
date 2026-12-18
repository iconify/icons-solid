import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/skt8xiv2c.css';
import '../../css/w/wwqfdebgh.css';
import '../../css/f/fcboihb9j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="skt8xiv2c"/><path class="wwqfdebgh"/><line x1="9.5" x2="9.5" y1="11" y2="17"/><path class="fcboihb9j"/><line x1="14.5" x2="14.5" y1="10.5" y2="17"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:restaurant-menu"} {...others} />);
}

export default Component;
