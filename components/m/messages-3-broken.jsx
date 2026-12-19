import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w7t2dwefk.css';
import '../../css/a/alq0p-rsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="w7t2dwefk"/><path class="alq0p-rsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-3-broken"} {...others} />);
}

export default Component;
