import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tovqfc4ov.css';
import '../../css/b/beqsu9rsp.css';
import '../../css/o/oyqqr-bww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tovqfc4ov"/><path class="beqsu9rsp"/><path class="oyqqr-bww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brifecase-cross-bulk"} {...others} />);
}

export default Component;
