import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iwdzgrb-q.css';
import '../../css/h/h_ihzfq2r.css';
import '../../css/l/l97asdbge.css';
import '../../css/n/ndnnscbhq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="iwdzgrb-q"/><rect class="h_ihzfq2r"/><rect class="l97asdbge"/><rect class="ndnnscbhq"/><line x1="12" x2="12" y1="17" y2="20.5"/><line x1="8" x2="16" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:color-bars"} {...others} />);
}

export default Component;
