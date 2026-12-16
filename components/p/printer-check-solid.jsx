import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/h/hj2kqnujh.css';
import '../../css/j/jlxj9frzl.css';
import '../../css/x/xoopcexvl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="hj2kqnujh"/><path class="jlxj9frzl wm-a"/><path class="wm-s xoopcexvl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:printer-check-solid"} {...others} />);
}

export default Component;
