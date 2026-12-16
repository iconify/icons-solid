import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y53r-6bqr.css';
import '../../css/j/j9ycbx8re.css';
import '../../css/z/zal6o-ble.css';
import '../../css/x/xjy9r1b3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y53r-6bqr"/><path class="j9ycbx8re wm-a"/><path class="wm-s zal6o-ble"/><path class="wm-s xjy9r1b3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:git-cherry-pick"} {...others} />);
}

export default Component;
