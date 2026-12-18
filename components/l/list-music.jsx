import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ee4xw4nbo.css';
import '../../css/n/nrindac_y.css';
import '../../css/j/j155lrb2r.css';
import '../../css/y/ykeqsrf6t.css';
import '../../css/h/hm_-_q7jo.css';
import '../../css/w/w3mmppd7m.css';
import '../../css/o/ofbqsgb-z.css';
import '../../css/p/p47jl7rrx.css';
import '../../css/x/x61y858fn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ee4xw4nbo"/><path class="nrindac_y"/><path class="j155lrb2r"/><path class="ykeqsrf6t"/><path class="hm_-_q7jo"/><path class="w3mmppd7m"/><path class="ofbqsgb-z"/><path class="p47jl7rrx"/><path class="x61y858fn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:list-music"} {...others} />);
}

export default Component;
