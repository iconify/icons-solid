import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hrwr-sbdo.css';
import '../../css/t/t4c2o3bgs.css';
import '../../css/g/gf1vb61wm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="hrwr-sbdo"/><path class="t4c2o3bgs"/><path class="gf1vb61wm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:mobile"} {...others} />);
}

export default Component;
