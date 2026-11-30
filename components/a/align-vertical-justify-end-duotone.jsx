import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yoy136bel.css';
import '../../css/z/zpmbsqb2n.css';
import '../../css/e/eisa2cb9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="yoy136bel"/><path class="zpmbsqb2n"/><path class="yoy136bel"/><path class="zpmbsqb2n"/><path class="eisa2cb9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-vertical-justify-end-duotone"} {...others} />);
}

export default Component;
