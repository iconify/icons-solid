import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hmq7x9bdo.css';
import '../../css/x/x01k6w01p.css';
import '../../css/d/dnfjs2r1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hmq7x9bdo"/><path class="x01k6w01p"/><path class="dnfjs2r1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wind-outline"} {...others} />);
}

export default Component;
