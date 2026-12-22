import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/txljtacuq.css';
import '../../css/q/qtynxbc9l.css';
import '../../css/f/f07y77btf.css';
import '../../css/p/pf6-q1biu.css';
import '../../css/v/vixy3ab3u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="txljtacuq"/><path class="qtynxbc9l"/><path class="f07y77btf"/><path class="pf6-q1biu"/><path class="vixy3ab3u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:map-pinned"} {...others} />);
}

export default Component;
