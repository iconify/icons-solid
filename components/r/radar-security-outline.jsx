import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aby2gllyw.css';
import '../../css/z/zra9jxbys.css';
import '../../css/j/j13nujytb.css';
import '../../css/h/h1c0uccju.css';
import '../../css/x/xv8sk-5oc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="aby2gllyw"/><path class="zra9jxbys"/><path class="j13nujytb"/><path class="h1c0uccju"/><path class="xv8sk-5oc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:radar-security-outline"} {...others} />);
}

export default Component;
