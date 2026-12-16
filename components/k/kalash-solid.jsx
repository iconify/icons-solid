import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ooz_6yb4a.css';
import '../../css/m/my7qiubiv.css';
import '../../css/b/bs0gdgb5r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ooz_6yb4a wm-a"/><path class="my7qiubiv wm-k"/><path class="bs0gdgb5r wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:kalash-solid"} {...others} />);
}

export default Component;
