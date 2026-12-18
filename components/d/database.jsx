import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqmmog9iu.css';
import '../../css/k/kr1k50khx.css';
import '../../css/x/xexcdgcri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jqmmog9iu"/><path class="kr1k50khx"/><path class="xexcdgcri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:database"} {...others} />);
}

export default Component;
