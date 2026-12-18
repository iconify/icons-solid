import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i8uhqrbsm.css';
import '../../css/g/ggvefzh4f.css';
import '../../css/e/e2ljskbcq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i8uhqrbsm"/><path class="ggvefzh4f"/><path class="e2ljskbcq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-down-right-circle"} {...others} />);
}

export default Component;
