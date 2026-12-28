import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/ma8j-bczz.css';
import '../../css/r/rg4p3cqut.css';
import '../../css/h/hpa6ikg6a.css';
import '../../css/t/t40f77brf.css';
import '../../css/t/t13i_di3z.css';
import '../../css/w/wrc5fi7gq.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ma8j-bczz"/><circle class="rg4p3cqut"/><path class="hpa6ikg6a"/><path class="t40f77brf"/><path class="t13i_di3z"/><path class="wrc5fi7gq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:mw-1x1"} {...others} />);
}

export default Component;
