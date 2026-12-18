import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i5552j0yx.css';
import '../../css/t/tvvyx6pxk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i5552j0yx"/><path class="tvvyx6pxk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:battery-three-cell-contrast"} {...others} />);
}

export default Component;
