import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kfn9orbmx.css';
import '../../css/j/jg2ki3bvc.css';
import '../../css/d/dm6esqszi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kfn9orbmx"/><path class="jg2ki3bvc"/><path class="dm6esqszi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:house-crack-ground"} {...others} />);
}

export default Component;
