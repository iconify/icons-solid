import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hj8i71fjm.css';
import '../../css/f/f7syx94iu.css';
import '../../css/x/x_7-iwawr.css';
import '../../css/k/kx-7x-bxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="hj8i71fjm"/><path class="f7syx94iu"/><path class="x_7-iwawr"/><path class="kx-7x-bxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:lamp"} {...others} />);
}

export default Component;
