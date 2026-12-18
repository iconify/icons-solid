import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/a/aubzk2bmw.css';
import '../../css/y/yzm7qgzfr.css';
import '../../css/d/dipg53bkf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="aubzk2bmw"/><path class="yzm7qgzfr"/><path class="dipg53bkf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:volume-high"} {...others} />);
}

export default Component;
