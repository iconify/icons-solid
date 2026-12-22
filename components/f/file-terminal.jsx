import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bn4g8ibtm.css';
import '../../css/b/blla-kmuz.css';
import '../../css/j/jjjjv2bnc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="bn4g8ibtm"/><path class="blla-kmuz"/><path class="jjjjv2bnc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-terminal"} {...others} />);
}

export default Component;
