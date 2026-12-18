import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rprfjjb2t.css';
import '../../css/h/hik6v8b5h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rprfjjb2t"/><line x1="12" x2="12" y1="14" y2="8.5"/><path class="hik6v8b5h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:houseplant"} {...others} />);
}

export default Component;
