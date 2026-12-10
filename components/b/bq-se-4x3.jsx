import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yt3bwdbiv.css';
import '../../css/k/kxqwtwojb.css';
import '../../css/b/bc5sl4b_x.css';
import '../../css/h/hg75h3iuc.css';
import '../../css/v/vpo65fbvx.css';
import '../../css/b/bm5q7-biq.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="yt3bwdbiv"/><path class="kxqwtwojb"/><path class="bc5sl4b_x"/><path class="hg75h3iuc"/><path class="vpo65fbvx"/><path class="bm5q7-biq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bq-se-4x3"} {...others} />);
}

export default Component;
