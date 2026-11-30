import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kszsuvb-a.css';
import '../../css/l/lntlf2jhf.css';
import '../../css/q/qumr4-b3j.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="kszsuvb-a"/><path class="lntlf2jhf"/><path class="qumr4-b3j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:ev-charger"} {...others} />);
}

export default Component;
