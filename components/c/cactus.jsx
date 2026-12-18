import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n3dekfb-o.css';
import '../../css/f/ffl_rdbti.css';
import '../../css/n/n391qfl3r.css';
import '../../css/r/rizhbdw2i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n3dekfb-o"/><path class="ffl_rdbti"/><path class="n391qfl3r"/><path class="rizhbdw2i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:cactus"} {...others} />);
}

export default Component;
