import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ebfhc3bac.css';
import '../../css/i/ivt9b5bvj.css';
import '../../css/o/op77jdbdg.css';
import '../../css/g/gqv3wr-xg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ebfhc3bac"/><path class="ivt9b5bvj"/><path class="op77jdbdg"/><path class="gqv3wr-xg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sailboat"} {...others} />);
}

export default Component;
