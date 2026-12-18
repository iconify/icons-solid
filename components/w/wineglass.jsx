import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mhsq3lldt.css';
import '../../css/e/ewkgh4rbu.css';
import '../../css/a/aqijxcd5r.css';
import '../../css/e/em1nz3bor.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mhsq3lldt"/><path class="ewkgh4rbu"/><path class="aqijxcd5r"/><path class="em1nz3bor"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wineglass"} {...others} />);
}

export default Component;
