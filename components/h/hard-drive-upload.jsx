import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/izjlm-txb.css';
import '../../css/b/bs0hjw3ax.css';
import '../../css/q/qew7bqb7z.css';
import '../../css/d/dqzl28brh.css';
import '../../css/t/tkhnjdb1y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="izjlm-txb"/><path class="bs0hjw3ax"/><path class="qew7bqb7z"/><path class="dqzl28brh"/><path class="tkhnjdb1y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:hard-drive-upload"} {...others} />);
}

export default Component;
