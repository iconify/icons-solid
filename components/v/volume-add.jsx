import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/gztai6b3u.css';
import '../../css/d/dnjr31b9o.css';
import '../../css/i/iqq-2zk9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="gztai6b3u"/><path class="dnjr31b9o"/><path class="iqq-2zk9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:volume-add"} {...others} />);
}

export default Component;
