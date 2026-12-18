import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m9p92up1o.css';
import '../../css/c/cy7hgibrj.css';
import '../../css/m/m5j3jabft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m9p92up1o"/><path class="cy7hgibrj"/><path class="m5j3jabft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cylinder"} {...others} />);
}

export default Component;
