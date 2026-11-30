import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c2dgibcnu.css';
import '../../css/l/ldb7rjgqu.css';
import '../../css/o/ocw_d5b7n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c2dgibcnu"/><path class="ldb7rjgqu"/><path class="ocw_d5b7n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sun-horizon"} {...others} />);
}

export default Component;
