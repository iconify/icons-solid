import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h93h9cblx.css';
import '../../css/r/r8-glbbsi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="h93h9cblx"/><path class="r8-glbbsi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:eraser-line-duo-stroke"} {...others} />);
}

export default Component;
