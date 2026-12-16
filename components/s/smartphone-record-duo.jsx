import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lcujd2b1d.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w07wvgbry.css';
import '../../css/z/zamxbmubp.css';
import '../../css/z/zq9zv-bdr.css';
import '../../css/e/eckbdzbcr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lcujd2b1d secondary"/><g class="dt0cm9dhy primary"><path class="w07wvgbry"/><path class="zamxbmubp"/><path class="zq9zv-bdr"/><path class="eckbdzbcr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:smartphone-record-duo"} {...others} />);
}

export default Component;
