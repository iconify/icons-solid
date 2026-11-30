import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oot493b0r.css';
import '../../css/f/fsp10ybsu.css';
import '../../css/v/v10x3f8ed.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oot493b0r"/><path class="fsp10ybsu"/><path class="v10x3f8ed"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:brain-ai"} {...others} />);
}

export default Component;
