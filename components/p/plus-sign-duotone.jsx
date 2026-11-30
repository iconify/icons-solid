import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o92uy0b6z.css';
import '../../css/d/d5y-5-brx.css';
import '../../css/z/z8g2jgblp.css';
import '../../css/w/wew0vnk_n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o92uy0b6z"/><path class="d5y-5-brx"/><path class="z8g2jgblp"/><path class="wew0vnk_n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:plus-sign-duotone"} {...others} />);
}

export default Component;
