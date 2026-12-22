import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/w/w9nesvtyj.css';
import '../../css/k/kz6ivcc8o.css';
import '../../css/a/afuvycbdw.css';
import '../../css/f/fy4bwhwbc.css';
import '../../css/e/e6zlk3t0i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="w9nesvtyj"/><path class="kz6ivcc8o"/><path class="afuvycbdw"/><path class="fy4bwhwbc"/><path class="e6zlk3t0i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:mouse-off"} {...others} />);
}

export default Component;
