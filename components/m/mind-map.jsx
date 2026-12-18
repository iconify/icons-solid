import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/ppcxltbrf.css';
import '../../css/l/l25de0sbw.css';
import '../../css/x/x2jqf3b-a.css';
import '../../css/z/zotz8ybro.css';
import '../../css/s/s2gpk1b9p.css';
import '../../css/l/liuofmb2c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ppcxltbrf"/><rect class="l25de0sbw"/><rect class="x2jqf3b-a"/><rect class="zotz8ybro"/><rect class="s2gpk1b9p"/><path class="liuofmb2c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mind-map"} {...others} />);
}

export default Component;
