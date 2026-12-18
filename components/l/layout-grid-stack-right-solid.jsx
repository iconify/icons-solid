import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/juus4dbtp.css';
import '../../css/l/lcwmnjbqk.css';
import '../../css/b/b34vusbjx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="juus4dbtp"/><path class="lcwmnjbqk"/><path class="b34vusbjx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-right-solid"} {...others} />);
}

export default Component;
