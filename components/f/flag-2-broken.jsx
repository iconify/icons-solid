import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rxgbi86sv.css';
import '../../css/y/y44ucgntk.css';
import '../../css/x/xhoozgbxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="rxgbi86sv"/><path class="y44ucgntk"/><path class="xhoozgbxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flag-2-broken"} {...others} />);
}

export default Component;
