import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uhvf3641p.css';
import '../../css/g/gozlrlgst.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uhvf3641p"/><path class="gozlrlgst"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:shield-check"} {...others} />);
}

export default Component;
