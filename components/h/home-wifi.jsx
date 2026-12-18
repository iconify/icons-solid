import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/p/p6yjiy36t.css';
import '../../css/i/ijylvswcp.css';
import '../../css/y/yp5xnndwa.css';
import '../../css/m/mf45v8srg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="p6yjiy36t"/><path class="ijylvswcp"/><path class="yp5xnndwa"/><path class="mf45v8srg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:home-wifi"} {...others} />);
}

export default Component;
