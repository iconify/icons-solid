import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bpm5zybmy.css';
import '../../css/s/sp1bhrs3k.css';
import '../../css/s/s4zpoiguq.css';
import '../../css/z/zho81q70n.css';
import '../../css/b/bizbd8b-k.css';
import '../../css/z/zrxcc59sn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bpm5zybmy"/><path class="sp1bhrs3k"/><path class="s4zpoiguq"/><path class="zho81q70n"/><path class="bizbd8b-k"/><path class="zrxcc59sn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-5-bulk"} {...others} />);
}

export default Component;
