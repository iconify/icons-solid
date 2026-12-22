import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/n/n0c-4pb_d.css';
import '../../css/c/cfbdwcj6g.css';
import '../../css/g/g0o_vr2vx.css';
import '../../css/u/u6r095btk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="n0c-4pb_d"/><path class="cfbdwcj6g"/><path class="g0o_vr2vx"/><path class="u6r095btk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-git"} {...others} />);
}

export default Component;
