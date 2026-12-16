import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/rxy_gubid.css';
import '../../css/m/mc0c1dbmi.css';
import '../../css/n/nqxk4q07a.css';
import '../../css/j/ja-h-cm2o.css';
import '../../css/m/mvv-vwplq.css';
import '../../css/u/u50zuab8n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="rxy_gubid wm-shadow"/><path class="mc0c1dbmi wm-shadow"/><path class="nqxk4q07a"/><path class="ja-h-cm2o"/><path class="mvv-vwplq"/><path class="u50zuab8n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:fuel"} {...others} />);
}

export default Component;
