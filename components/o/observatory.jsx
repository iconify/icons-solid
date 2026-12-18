import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/br1oiz8gm.css';
import '../../css/f/f8g4nbc9s.css';
import '../../css/r/r1j4xqb5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="br1oiz8gm"/><line x1="5" x2="19" y1="13.5" y2="13.5"/><path class="f8g4nbc9s"/><line x1="3" x2="21" y1="20.5" y2="20.5"/><path class="r1j4xqb5h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:observatory"} {...others} />);
}

export default Component;
