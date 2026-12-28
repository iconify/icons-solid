import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eifdkdbfq.css';
import '../../css/l/l-8sc6bnw.css';
import '../../css/q/qwx24wbfb.css';
import '../../css/w/wt2pvef7p.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="eifdkdbfq"/><path class="l-8sc6bnw"/><path class="qwx24wbfb"/><path class="wt2pvef7p"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bs-1x1"} {...others} />);
}

export default Component;
