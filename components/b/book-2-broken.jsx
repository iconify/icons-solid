import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fq-e3bw7c.css';
import '../../css/o/oj7uxbvhy.css';
import '../../css/c/c9mhkx8bg.css';
import '../../css/o/ojvu33bfb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fq-e3bw7c"/><path class="oj7uxbvhy"/><path class="c9mhkx8bg"/><path class="ojvu33bfb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-2-broken"} {...others} />);
}

export default Component;
