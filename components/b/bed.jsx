import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/yok5v24cn.css';
import '../../css/a/a4iqbkfny.css';
import '../../css/k/kj5m34bzq.css';
import '../../css/z/z6ttvkb1f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow yok5v24cn"/><path class="a4iqbkfny wm-shadow"/><path class="kj5m34bzq"/><path class="z6ttvkb1f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:bed"} {...others} />);
}

export default Component;
