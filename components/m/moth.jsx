import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1dm0rb3d.css';
import '../../css/f/fv956p-1m.css';
import '../../css/a/al14g-45j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i1dm0rb3d"/><circle class="fv956p-1m"/><circle class="al14g-45j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:moth"} {...others} />);
}

export default Component;
