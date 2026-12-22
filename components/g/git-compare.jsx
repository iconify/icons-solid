import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/lprb4i1xr.css';
import '../../css/z/z_ttv8ldt.css';
import '../../css/l/lxsb7t2ga.css';
import '../../css/k/kvwwn7bqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="lprb4i1xr"/><path class="z_ttv8ldt"/><path class="lxsb7t2ga"/><path class="kvwwn7bqq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:git-compare"} {...others} />);
}

export default Component;
