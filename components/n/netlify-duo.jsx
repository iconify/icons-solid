import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t-0jhmnep.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/km82m5vli.css';
import '../../css/x/xw39wz3zw.css';
import '../../css/c/cy2ab0tvq.css';
import '../../css/u/umadpu--e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary t-0jhmnep"/><g class="dt0cm9dhy primary"><path class="km82m5vli"/><path class="xw39wz3zw"/><path class="cy2ab0tvq"/><path class="umadpu--e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:netlify-duo"} {...others} />);
}

export default Component;
