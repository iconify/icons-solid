import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4q27ebet.css';
import '../../css/t/t88z8mbby.css';
import '../../css/w/w8-r6rb_z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="t4q27ebet"/><circle class="t88z8mbby"/><line x1="12" x2="12" y1="6.25" y2="8.5"/><path class="w8-r6rb_z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ski-pass"} {...others} />);
}

export default Component;
