import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sta4ecb9e.css';
import '../../css/l/l3nb-k09w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sta4ecb9e"/><path class="l3nb-k09w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:thumbs-down"} {...others} />);
}

export default Component;
