import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bdfd9dg7i.css';
import '../../css/r/r5fopmbfr.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/w/wy_67ibjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="bdfd9dg7i"/><path class="r5fopmbfr"/><path class="c48ahdn6d"/><path class="wy_67ibjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:invoice-check"} {...others} />);
}

export default Component;
