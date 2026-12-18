import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u22tajpeb.css';
import '../../css/n/nyk14ybcw.css';
import '../../css/g/gris14b9v.css';
import '../../css/n/nb3v-3byy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="u22tajpeb"/><path class="nyk14ybcw"/><circle class="gris14b9v"/><path class="nb3v-3byy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:jack-in-the-box"} {...others} />);
}

export default Component;
