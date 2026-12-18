import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w70qqt9ud.css';
import '../../css/a/au-0zjd_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w70qqt9ud"/><line x1="3" x2="8.5" y1="14.5" y2="14.5"/><rect class="au-0zjd_v"/><line x1="15.5" x2="21" y1="14.5" y2="14.5"/><line x1="3" x2="21" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:submarine-cable"} {...others} />);
}

export default Component;
