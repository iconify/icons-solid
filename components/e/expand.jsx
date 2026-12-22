import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kxl1pfb8d.css';
import '../../css/u/uljqjfb6e.css';
import '../../css/o/o9nmx3ttz.css';
import '../../css/a/awk7flb8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="kxl1pfb8d"/><path class="uljqjfb6e"/><path class="o9nmx3ttz"/><path class="awk7flb8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:expand"} {...others} />);
}

export default Component;
