import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o8mvqbblu.css';
import '../../css/v/vzvx-fbol.css';
import '../../css/v/v0wj94bqg.css';
import '../../css/c/ckgr_tzft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="o8mvqbblu"/><path class="vzvx-fbol"/><path class="v0wj94bqg"/><path class="ckgr_tzft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-send-bulk"} {...others} />);
}

export default Component;
