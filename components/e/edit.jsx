import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/frgyfjb0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="frgyfjb0t"/><line x1="5" x2="8" y1="15.5" y2="18.5"/><line x1="14.75" x2="17.75" y1="5.75" y2="8.75"/><line x1="12.5" x2="20.5" y1="20" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:edit"} {...others} />);
}

export default Component;
