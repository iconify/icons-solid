import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/opuzq-1xm.css';
import '../../css/x/x6bk7abrn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="opuzq-1xm"/><path class="x6bk7abrn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:list-tree"} {...others} />);
}

export default Component;
