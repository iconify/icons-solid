import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbylwrb-u.css';
import '../../css/v/vrbbmcbmw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="vbylwrb-u"/><path class="vrbbmcbmw"/><line x1="9.5" x2="14.5" y1="16.25" y2="16.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coffee-grinder"} {...others} />);
}

export default Component;
