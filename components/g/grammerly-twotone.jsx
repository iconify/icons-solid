import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1ayp0dht.css';
import '../../css/e/eeb66dztn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p1ayp0dht"/><path class="eeb66dztn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grammerly-twotone"} {...others} />);
}

export default Component;
