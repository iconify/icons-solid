import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lr3eng_2l.css';
import '../../css/g/gl30gdc6t.css';
import '../../css/k/kmu9wdl4p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lr3eng_2l"/><circle class="gl30gdc6t"/><path class="kmu9wdl4p"/><line x1="16" x2="16" y1="15" y2="19.35"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:parrot"} {...others} />);
}

export default Component;
