import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/je0zxrb-i.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g9lc89qqm.css';
import '../../css/l/l9z65i5xm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="je0zxrb-i secondary"/><g class="dt0cm9dhy primary"><path class="g9lc89qqm"/><path class="l9z65i5xm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:firefox-duo"} {...others} />);
}

export default Component;
