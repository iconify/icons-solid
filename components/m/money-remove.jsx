import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/y/ytx9onbtr.css';
import '../../css/p/p21g57lsm.css';
import '../../css/c/chr44dc9x.css';
import '../../css/e/e9qvj-76k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h7wqe9wcf"/><path class="ytx9onbtr"/><path class="p21g57lsm"/><path class="chr44dc9x"/><path class="e9qvj-76k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:money-remove"} {...others} />);
}

export default Component;
