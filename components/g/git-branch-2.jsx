import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/a/a8f478axb.css';
import '../../css/m/mhhfzibaz.css';
import '../../css/e/eoo-di8bc.css';
import '../../css/s/sttf7moum.css';
import '../../css/i/ipy4d-eds.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="a8f478axb"/><path class="mhhfzibaz"/><path class="eoo-di8bc"/><path class="sttf7moum"/><path class="ipy4d-eds"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:git-branch-2"} {...others} />);
}

export default Component;
