import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ir20jbbmw.css';
import '../../css/b/bbo9-qn3f.css';
import '../../css/m/mba8suh7h.css';
import '../../css/d/dw12vyxcd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ir20jbbmw wm-k"/><path class="bbo9-qn3f wm-k"/><path class="mba8suh7h wm-s"/><path class="dw12vyxcd wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:crystal-ball"} {...others} />);
}

export default Component;
