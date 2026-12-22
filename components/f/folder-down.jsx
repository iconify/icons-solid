import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kkikcjlfq.css';
import '../../css/j/jtob9bb8w.css';
import '../../css/h/hqs0tacdg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="kkikcjlfq"/><path class="jtob9bb8w"/><path class="hqs0tacdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-down"} {...others} />);
}

export default Component;
