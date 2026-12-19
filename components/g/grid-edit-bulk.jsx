import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uqya62brp.css';
import '../../css/y/yppyfd1zk.css';
import '../../css/j/jz82dubgy.css';
import '../../css/x/xw2oyw9gz.css';
import '../../css/g/gnnpmzzoq.css';
import '../../css/d/d93x25iel.css';
import '../../css/j/jth48pbly.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uqya62brp"/><path class="yppyfd1zk"/><path class="jz82dubgy"/><path class="xw2oyw9gz"/><path class="gnnpmzzoq"/><path class="d93x25iel"/><path class="jth48pbly"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-edit-bulk"} {...others} />);
}

export default Component;
