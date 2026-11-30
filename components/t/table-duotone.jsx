import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/j/j835zw5-z.css';
import '../../css/y/yngda3bvc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="h2-2dgnfu"/><path class="irrffbcbq"/><path class="j835zw5-z"/><path class="yngda3bvc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:table-duotone"} {...others} />);
}

export default Component;
