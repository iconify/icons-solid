import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m6auxkgek.css';
import '../../css/s/s9pal-ykq.css';
import '../../css/q/q1lppgsnm.css';
import '../../css/u/ui5q4dbbl.css';
import '../../css/z/zafpuw56e.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="m6auxkgek"/><path class="s9pal-ykq"/><path class="q1lppgsnm"/><path class="ui5q4dbbl"/><path class="zafpuw56e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gy-4x3"} {...others} />);
}

export default Component;
