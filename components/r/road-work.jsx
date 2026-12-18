import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fcipweb6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="fcipweb6d"/><line x1="7.5" x2="10.5" y1="12.5" y2="6"/><line x1="13" x2="16" y1="12.5" y2="6"/><line x1="6" x2="6" y1="12.5" y2="20.5"/><line x1="18" x2="18" y1="12.5" y2="20.5"/><line x1="3.75" x2="8.25" y1="20.5" y2="20.5"/><line x1="15.75" x2="20.25" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:road-work"} {...others} />);
}

export default Component;
