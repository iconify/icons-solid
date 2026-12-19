import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/o4tg6r2ad.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a40407g9k.css';
import '../../css/v/v54wj49kx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="o4tg6r2ad secondary"/><g class="dt0cm9dhy primary"><path class="a40407g9k"/><path class="v54wj49kx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:filter-check-duo"} {...others} />);
}

export default Component;
