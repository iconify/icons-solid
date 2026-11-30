import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oh8j8ub2v.css';
import '../../css/k/kqsazpb5c.css';
import '../../css/j/jy2u6qbys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oh8j8ub2v"/><path class="kqsazpb5c"/><path class="jy2u6qbys"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:square-split-horizontal"} {...others} />);
}

export default Component;
