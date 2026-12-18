import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/br0k0qb3a.css';
import '../../css/i/ih-41zbto.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="br0k0qb3a"/><line x1="14.5" x2="17.5" y1="6.5" y2="9.5"/><path class="ih-41zbto"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ai-writing"} {...others} />);
}

export default Component;
