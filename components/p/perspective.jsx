import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yr9xbnbbl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yr9xbnbbl"/><line x1="10.25" x2="9" y1="4.5" y2="19.5"/><line x1="13.75" x2="15" y1="4.5" y2="19.5"/><line x1="4.75" x2="19.25" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:perspective"} {...others} />);
}

export default Component;
