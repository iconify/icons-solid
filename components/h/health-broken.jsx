import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/seff0dbul.css';
import '../../css/w/wo9f1mw-i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="seff0dbul"/><path class="wo9f1mw-i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:health-broken"} {...others} />);
}

export default Component;
