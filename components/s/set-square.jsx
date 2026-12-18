import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tg4hk9b9w.css';
import '../../css/v/voplasb3h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tg4hk9b9w"/><path class="voplasb3h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:set-square"} {...others} />);
}

export default Component;
