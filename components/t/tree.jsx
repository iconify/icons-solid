import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dwsvgab7t.css';
import '../../css/l/lfptsq4gc.css';
import '../../css/d/dwu6fdceq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dwsvgab7t"/><path class="lfptsq4gc"/><path class="dwu6fdceq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tree"} {...others} />);
}

export default Component;
