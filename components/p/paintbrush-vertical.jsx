import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i23lnjb1f.css';
import '../../css/i/ia741-rbv.css';
import '../../css/v/vgefm5bwn.css';
import '../../css/v/v-a0ce1dh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="i23lnjb1f"/><path class="ia741-rbv"/><path class="vgefm5bwn"/><path class="v-a0ce1dh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:paintbrush-vertical"} {...others} />);
}

export default Component;
