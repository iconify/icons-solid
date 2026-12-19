import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d_89eg6xv.css';
import '../../css/n/n-kjfknkw.css';
import '../../css/g/go9pwtbux.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d_89eg6xv"/><path class="n-kjfknkw"/><path class="go9pwtbux"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-right-bulk"} {...others} />);
}

export default Component;
