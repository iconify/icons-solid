import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/ve1ivbzfd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ve1ivbzfd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eraser-type-paragraph-character-bold"} {...others} />);
}

export default Component;
