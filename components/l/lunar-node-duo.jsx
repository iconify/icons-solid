import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wssn1ma5s.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bsyas4bkz.css';
import '../../css/r/rvw7kybgw.css';
import '../../css/m/m6zw-fbmd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary wssn1ma5s"/><g class="dt0cm9dhy primary"><path class="bsyas4bkz"/><path class="rvw7kybgw"/><path class="m6zw-fbmd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:lunar-node-duo"} {...others} />);
}

export default Component;
