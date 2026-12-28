import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/ma8j-bczz.css';
import '../../css/s/seax8p41b.css';
import '../../css/j/j4sivshkx.css';
import '../../css/s/s46teyb5y.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ma8j-bczz"/><path class="seax8p41b"/><path class="j4sivshkx"/><path class="s46teyb5y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:pg-1x1"} {...others} />);
}

export default Component;
