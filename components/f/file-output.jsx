import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/d/d6fq131cb.css';
import '../../css/p/p_r5_u4jv.css';
import '../../css/k/kfup5-qlx.css';
import '../../css/k/kuq1hbb8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="d6fq131cb"/><path class="p_r5_u4jv"/><path class="kfup5-qlx"/><path class="kuq1hbb8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-output"} {...others} />);
}

export default Component;
