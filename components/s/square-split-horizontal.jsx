import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uh67wkbyg.css';
import '../../css/m/m-y27bbsm.css';
import '../../css/l/lxqdbpbzn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uh67wkbyg"/><path class="m-y27bbsm"/><path class="lxqdbpbzn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:square-split-horizontal"} {...others} />);
}

export default Component;
