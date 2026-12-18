import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/r/r9jwlnbrg.css';
import '../../css/q/q98uhe0dd.css';
import '../../css/w/w-m1o5btv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sul8xtbfm"/><path class="r9jwlnbrg"/><path class="q98uhe0dd"/><path class="w-m1o5btv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:percent-square"} {...others} />);
}

export default Component;
