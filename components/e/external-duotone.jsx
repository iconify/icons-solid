import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pjpofbchx.css';
import '../../css/z/zv-d4d89x.css';
import '../../css/h/hjfrwcbak.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pjpofbchx"/><path class="zv-d4d89x"/><path class="hjfrwcbak"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:external-duotone"} {...others} />);
}

export default Component;
