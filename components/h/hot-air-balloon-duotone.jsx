import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jdk-m01te.css';
import '../../css/c/c-ef0jbrz.css';
import '../../css/f/fb2ngd4wa.css';
import '../../css/j/j58qcnbgd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jdk-m01te"/><path class="c-ef0jbrz"/><path class="fb2ngd4wa"/><path class="j58qcnbgd"/><path class="c-ef0jbrz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hot-air-balloon-duotone"} {...others} />);
}

export default Component;
