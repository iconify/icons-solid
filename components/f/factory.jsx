import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ykfe1-bwh.css';
import '../../css/g/gtgmguj0a.css';
import '../../css/u/ut_iwotvj.css';
import '../../css/j/jp6sj1b1e.css';
import '../../css/s/spw4_kbhy.css';
import '../../css/o/os58ukbyv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ykfe1-bwh"/><path class="gtgmguj0a"/><path class="ut_iwotvj"/><path class="jp6sj1b1e"/><path class="spw4_kbhy"/><path class="os58ukbyv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:factory"} {...others} />);
}

export default Component;
