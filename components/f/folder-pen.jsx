import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/s0y3xlkel.css';
import '../../css/v/vjfa-m1ik.css';
import '../../css/i/iisqrebja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="s0y3xlkel"/><path class="vjfa-m1ik"/><path class="iisqrebja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-pen"} {...others} />);
}

export default Component;
