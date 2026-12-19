import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/spj2pebto.css';
import '../../css/q/qdzu_pusz.css';
import '../../css/z/z-xmu1hix.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="spj2pebto"/><path class="qdzu_pusz"/><path class="z-xmu1hix"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-essetional-bulk"} {...others} />);
}

export default Component;
