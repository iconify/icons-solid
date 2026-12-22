import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/e3nkds47g.css';
import '../../css/j/j9lu6p-_v.css';
import '../../css/s/so3bzybsu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="e3nkds47g"/><path class="j9lu6p-_v"/><path class="so3bzybsu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-up"} {...others} />);
}

export default Component;
