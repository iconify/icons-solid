import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/qtwquygss.css';
import '../../css/t/t8xqp-bgo.css';
import '../../css/g/gr7btobed.css';
import '../../css/j/j89rp0c_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="qtwquygss"/><path class="t8xqp-bgo"/><path class="gr7btobed"/><path class="j89rp0c_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:watch"} {...others} />);
}

export default Component;
