import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oz2is3b7q.css';
import '../../css/f/ff5_ldb1o.css';
import '../../css/h/hysv3zbjm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oz2is3b7q"/><path class="ff5_ldb1o"/><path class="hysv3zbjm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bicycle"} {...others} />);
}

export default Component;
