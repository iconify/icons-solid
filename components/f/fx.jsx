import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qt-a25bin.css';
import '../../css/y/y1fl47bxx.css';

const viewBox = {"width":180,"height":180};
const content = `<g class="ft5dv1b6b"><rect class="qt-a25bin"/><path class="y1fl47bxx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:fx"} {...others} />);
}

export default Component;
