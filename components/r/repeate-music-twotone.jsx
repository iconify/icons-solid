import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/umy8yc4ee.css';
import '../../css/w/w10b0abvg.css';
import '../../css/a/axvt7ubfw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="umy8yc4ee"/><path class="w10b0abvg"/><path class="axvt7ubfw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeate-music-twotone"} {...others} />);
}

export default Component;
