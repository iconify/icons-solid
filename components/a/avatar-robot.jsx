import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fs335acpy.css';
import '../../css/t/tr9dk5p1n.css';
import '../../css/v/vxxt9jbio.css';
import '../../css/u/ugbrhsibg.css';
import '../../css/t/tugl6ub9e.css';
import '../../css/e/e81zil5bu.css';
import '../../css/k/klvyi3ube.css';
import '../../css/f/fdhn0tftj.css';
import '../../css/u/udo_g3b6h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="fs335acpy"><path class="tr9dk5p1n wm-shadow"/><path class="vxxt9jbio wm-a"/><path class="ugbrhsibg wm-a"/><path class="tugl6ub9e wm-k"/><path class="e81zil5bu wm-k"/><path class="klvyi3ube wm-k"/><path class="fdhn0tftj wm-k"/><path class="udo_g3b6h wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:avatar-robot"} {...others} />);
}

export default Component;
