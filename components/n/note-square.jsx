import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/q/qc-2beb3c.css';
import '../../css/m/m5g0owofy.css';
import '../../css/q/qk2usu8zm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sul8xtbfm"/><path class="qc-2beb3c"/><path class="m5g0owofy"/><path class="qk2usu8zm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:note-square"} {...others} />);
}

export default Component;
