import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qul6vqf9j.css';
import '../../css/h/ht_6e3b4c.css';
import '../../css/k/kdlqg094d.css';
import '../../css/u/u3uj1rahn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="qul6vqf9j"/><path class="ht_6e3b4c"/><path class="kdlqg094d"/><path class="u3uj1rahn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-search-outline"} {...others} />);
}

export default Component;
