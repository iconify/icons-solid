import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wpzg0gj1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="wpzg0gj1m"/><line x1="7" x2="7" y1="15" y2="20.5"/><line x1="17" x2="17" y1="15" y2="20.5"/><line x1="4" x2="20" y1="20.5" y2="20.5"/><line x1="6" x2="14" y1="7.5" y2="7.5"/><line x1="6" x2="11" y1="11" y2="11"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:billboard"} {...others} />);
}

export default Component;
