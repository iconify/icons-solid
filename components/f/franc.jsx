import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mrlnlqbyo.css';
import '../../css/z/z5ppn0vso.css';
import '../../css/t/t-ezw9csu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mrlnlqbyo"/><path class="z5ppn0vso"/><path class="t-ezw9csu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:franc"} {...others} />);
}

export default Component;
