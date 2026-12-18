import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ac8hm569z.css';
import '../../css/w/wg6rh2b4p.css';
import '../../css/d/dvouwabed.css';
import '../../css/v/vw696ybnd.css';
import '../../css/s/sv6irhjyi.css';
import '../../css/x/xth4idu6q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ac8hm569z"/><circle class="wg6rh2b4p"/><circle class="dvouwabed"/><circle class="vw696ybnd"/><circle class="sv6irhjyi"/><path class="xth4idu6q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:carbon-footprint"} {...others} />);
}

export default Component;
