import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vid7d0bld.css';
import '../../css/a/a48gw-b9e.css';
import '../../css/w/wkiiy0lar.css';
import '../../css/v/v58105fnw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vid7d0bld"/><rect class="a48gw-b9e"/><line x1="8.5" x2="8.5" y1="11" y2="17.75"/><rect class="wkiiy0lar"/><line x1="14.5" x2="14.5" y1="13" y2="17.75"/><path class="v58105fnw"/><line x1="6" x2="18" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wetland"} {...others} />);
}

export default Component;
