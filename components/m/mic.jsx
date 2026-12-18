import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uf1riybaw.css';
import '../../css/q/qp9lrjw8a.css';
import '../../css/o/oh6y9xbim.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uf1riybaw"/><path class="qp9lrjw8a"/><path class="oh6y9xbim"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mic"} {...others} />);
}

export default Component;
