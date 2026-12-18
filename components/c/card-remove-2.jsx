import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/feo0iu1bl.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/n/n6v5sgb-q.css';
import '../../css/n/nsscxpbtv.css';
import '../../css/v/vv1cil0xg.css';
import '../../css/v/vbmhmghhk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="feo0iu1bl"/><path class="s7ohnhblw"/><path class="n6v5sgb-q"/><path class="nsscxpbtv"/><path class="vv1cil0xg"/><path class="vbmhmghhk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-remove-2"} {...others} />);
}

export default Component;
