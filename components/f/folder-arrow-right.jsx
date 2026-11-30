import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xox0s3b9l.css';
import '../../css/l/l3u3516vu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xox0s3b9l"/><path class="l3u3516vu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:folder-arrow-right"} {...others} />);
}

export default Component;
