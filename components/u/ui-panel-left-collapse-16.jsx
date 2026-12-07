import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f3pu3wmmk.css';
import '../../css/v/v4t3l6h1j.css';

const viewBox = {"width":16,"height":16};
const content = `<path class="f3pu3wmmk"/><path clip-rule="evenodd" class="v4t3l6h1j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qlementine-icons:ui-panel-left-collapse-16"} {...others} />);
}

export default Component;
