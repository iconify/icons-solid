import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/x/xg7zqy9vk.css';
import '../../css/n/ndizcqi7b.css';
import '../../css/b/bh1v72iad.css';
import '../../css/i/ip7w8yodl.css';
import '../../css/l/l4ycmfb-d.css';
import '../../css/s/st3aopb7l.css';
import '../../css/s/smbenjgxx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="xg7zqy9vk"/><path class="ndizcqi7b"/></g><path class="bh1v72iad"/><path class="ip7w8yodl"/><path class="l4ycmfb-d"/><path class="st3aopb7l"/><path class="smbenjgxx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-circle-duotone"} {...others} />);
}

export default Component;
