import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c6_atlbbz.css';
import '../../css/k/ka7n2pbgf.css';
import '../../css/o/ok9hqccsv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c6_atlbbz"/><path class="ka7n2pbgf"/><path class="ok9hqccsv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:folder-git"} {...others} />);
}

export default Component;
