import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y0orlzbqt.css';
import '../../css/p/ppext-bin.css';
import '../../css/z/zc1xx2vkb.css';
import '../../css/i/ihir_ibap.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y0orlzbqt"/><path class="ppext-bin"/><path class="wm-s zc1xx2vkb"/><path class="ihir_ibap wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:roller-coaster-duo"} {...others} />);
}

export default Component;
