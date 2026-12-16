import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hot_u2bxm.css';
import '../../css/n/n1mjunbsu.css';
import '../../css/a/ajli--bco.css';
import '../../css/y/yzou8kbog.css';

const viewBox = {"width":145,"height":145,"left":-0.8,"top":0.1};
const content = `<path class="hot_u2bxm"/><g class="n1mjunbsu"><circle class="ajli--bco"/><path class="yzou8kbog"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:wizebot"} {...others} />);
}

export default Component;
