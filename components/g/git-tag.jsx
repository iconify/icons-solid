import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e00ieabex.css';
import '../../css/p/ph8duvc0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e00ieabex"/><circle class="ph8duvc0t"/><line x1="5.75" x2="8.25" y1="12" y2="12"/><line x1="12.75" x2="15.5" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:git-tag"} {...others} />);
}

export default Component;
