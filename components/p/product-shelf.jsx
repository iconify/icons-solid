import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xwlcmyxvb.css';
import '../../css/g/gl364fbhn.css';
import '../../css/x/x8kg5-vie.css';
import '../../css/x/xfu4e16qv.css';
import '../../css/a/a5r5gnims.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xwlcmyxvb"/><line x1="3.5" x2="20.5" y1="11.5" y2="11.5"/><line x1="3.5" x2="20.5" y1="19" y2="19"/><path class="gl364fbhn"/><line x1="7.75" x2="7.75" y1="7" y2="5"/><rect class="x8kg5-vie"/><rect class="xfu4e16qv"/><rect class="a5r5gnims"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:product-shelf"} {...others} />);
}

export default Component;
