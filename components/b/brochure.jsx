import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m14-cy6rv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m14-cy6rv"/><line x1="9" x2="9" y1="4" y2="20"/><line x1="15" x2="15" y1="4" y2="20"/><line x1="11.25" x2="12.75" y1="8.5" y2="8.5"/><line x1="11.25" x2="12.75" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:brochure"} {...others} />);
}

export default Component;
