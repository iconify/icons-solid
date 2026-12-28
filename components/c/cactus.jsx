import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n3dekfb-o.css';
import '../../css/x/xlva0cbfn.css';
import '../../css/o/oo5vp5bgi.css';
import '../../css/r/rizhbdw2i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n3dekfb-o"/><path class="xlva0cbfn"/><path class="oo5vp5bgi"/><path class="rizhbdw2i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cactus"} {...others} />);
}

export default Component;
