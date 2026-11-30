import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jgff3nlzg.css';
import '../../css/r/r-btnzl1s.css';
import '../../css/a/a4oza3fug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jgff3nlzg"/><path class="r-btnzl1s"/><path class="a4oza3fug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:step-forward-filled"} {...others} />);
}

export default Component;
