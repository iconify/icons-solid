import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m0rcozhyv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m0rcozhyv"/><line x1="3" x2="5" y1="12" y2="12"/><line x1="8.25" x2="10.25" y1="12" y2="12"/><line x1="13.75" x2="15.75" y1="12" y2="12"/><line x1="19" x2="21" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flip-vertical"} {...others} />);
}

export default Component;
