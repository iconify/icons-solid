import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z-bf3xbdx.css';
import '../../css/g/gga6m68da.css';
import '../../css/r/r4eg_743o.css';
import '../../css/z/zd4qyt5ck.css';
import '../../css/v/vbcw7lbed.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="z-bf3xbdx"/><path class="gga6m68da"/><path class="r4eg_743o"/><path class="zd4qyt5ck"/><path class="vbcw7lbed"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:es-pv-4x3"} {...others} />);
}

export default Component;
