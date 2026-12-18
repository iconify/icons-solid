import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dov5q08cp.css';
import '../../css/o/okdg_t3zw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dov5q08cp"/><path class="okdg_t3zw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mouse-pointer-click"} {...others} />);
}

export default Component;
