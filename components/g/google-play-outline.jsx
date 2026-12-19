import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ec3njib3v.css';
import '../../css/h/hccnqpb_i.css';
import '../../css/a/ajrnkub9r.css';
import '../../css/z/zteixtbfd.css';
import '../../css/e/etlo0rxhe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ec3njib3v"/><path class="hccnqpb_i"/><path class="ajrnkub9r"/><path class="zteixtbfd"/><path class="etlo0rxhe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-play-outline"} {...others} />);
}

export default Component;
