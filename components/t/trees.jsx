import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n3wdzxbla.css';
import '../../css/t/t56ya95qb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="n3wdzxbla"/><line x1="8" x2="8" y1="13.25" y2="20.5"/><path class="t56ya95qb"/><line x1="16.5" x2="16.5" y1="15" y2="20.5"/><line x1="3" x2="21" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trees"} {...others} />);
}

export default Component;
