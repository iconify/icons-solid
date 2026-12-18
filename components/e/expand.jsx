import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r3wf8fh6s.css';
import '../../css/z/za76xtbez.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r3wf8fh6s"/><path class="za76xtbez"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:expand"} {...others} />);
}

export default Component;
