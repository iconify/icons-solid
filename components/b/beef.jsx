import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sl7irgi9m.css';
import '../../css/x/xh7dkub7z.css';
import '../../css/x/xisp45bgi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sl7irgi9m"/><path class="wm-a xh7dkub7z"/><path class="wm-a xisp45bgi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:beef"} {...others} />);
}

export default Component;
