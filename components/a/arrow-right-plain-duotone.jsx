import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o92uy0b6z.css';
import '../../css/y/ybe-sbcbg.css';
import '../../css/z/z8g2jgblp.css';
import '../../css/h/hvtlqcc0b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o92uy0b6z"/><path class="ybe-sbcbg"/><path class="z8g2jgblp"/><path class="hvtlqcc0b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-right-plain-duotone"} {...others} />);
}

export default Component;
