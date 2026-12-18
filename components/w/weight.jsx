import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/kmjxn9bwk.css';
import '../../css/t/t080v1b6i.css';
import '../../css/b/b4ygsnb6r.css';
import '../../css/i/ic3t_d28m.css';
import '../../css/b/bvfcf8bru.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="kmjxn9bwk"/><path class="t080v1b6i"/><path class="b4ygsnb6r"/><path class="ic3t_d28m"/><path class="bvfcf8bru"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:weight"} {...others} />);
}

export default Component;
