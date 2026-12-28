import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nwbi1vbrh.css';
import '../../css/f/f6ffxbbbx.css';
import '../../css/p/psy8j1bkc.css';
import '../../css/o/o7ponvbqs.css';
import '../../css/h/h51ojdbou.css';
import '../../css/k/k766te8iw.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="nwbi1vbrh"/><path class="f6ffxbbbx"/><path class="psy8j1bkc"/><circle class="o7ponvbqs"/><circle class="h51ojdbou"/><path class="k766te8iw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:az-4x3"} {...others} />);
}

export default Component;
