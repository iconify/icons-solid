import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sw3u77b9v.css';
import '../../css/e/ec67nsb6n.css';
import '../../css/y/yuq9fonwi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sw3u77b9v"/><path class="ec67nsb6n"/><path class="yuq9fonwi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-twotone"} {...others} />);
}

export default Component;
