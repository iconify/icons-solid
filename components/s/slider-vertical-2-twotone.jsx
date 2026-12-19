import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfjt88buw.css';
import '../../css/v/v0mhrsupo.css';
import '../../css/o/o0v3cdble.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sfjt88buw"/><path class="v0mhrsupo"/><path class="o0v3cdble"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-vertical-2-twotone"} {...others} />);
}

export default Component;
