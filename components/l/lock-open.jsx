import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jyj16cc-z.css';
import '../../css/q/qcs5_7bze.css';
import '../../css/p/pwf9-mz2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jyj16cc-z"/><path class="qcs5_7bze"/><path class="pwf9-mz2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lock-open"} {...others} />);
}

export default Component;
