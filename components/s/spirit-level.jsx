import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ogvy9oxol.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ogvy9oxol"/><line x1="8.25" x2="8.25" y1="10" y2="14"/><line x1="15.75" x2="15.75" y1="10" y2="14"/><circle class="k5cuun4bu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spirit-level"} {...others} />);
}

export default Component;
