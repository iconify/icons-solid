import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a4ow6nwwl.css';
import '../../css/f/f2pqn5bcc.css';
import '../../css/j/j151ozfxa.css';
import '../../css/w/wr2i5sbpr.css';
import '../../css/o/owe2kfhox.css';
import '../../css/p/pgyq57bbv.css';
import '../../css/u/u7tqgvb9y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a4ow6nwwl"/><path class="f2pqn5bcc"/><path class="j151ozfxa"/><path class="wr2i5sbpr"/><path class="owe2kfhox"/><path class="pgyq57bbv"/><path class="u7tqgvb9y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:grid-lock"} {...others} />);
}

export default Component;
