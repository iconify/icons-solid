import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv9qcacyl.css';
import '../../css/l/lf4r4vber.css';
import '../../css/q/qxelt57dk.css';
import '../../css/b/b1-ybdbrq.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="nv9qcacyl"><path class="lf4r4vber"/><path class="qxelt57dk"/><path class="b1-ybdbrq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ro-4x3"} {...others} />);
}

export default Component;
