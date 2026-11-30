import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ur8zpu3ui.css';
import '../../css/j/j3gm5rklp.css';
import '../../css/c/c86ogzbjf.css';
import '../../css/k/ko0bt2g9f.css';
import '../../css/p/p_a0n-5uy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ur8zpu3ui"/><path class="j3gm5rklp"/><path class="c86ogzbjf"/><path class="ko0bt2g9f"/><path class="p_a0n-5uy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:insert-row-filled"} {...others} />);
}

export default Component;
