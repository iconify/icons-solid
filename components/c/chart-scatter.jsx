import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oykw2nbed.css';
import '../../css/b/bpfbo_baa.css';
import '../../css/e/en45kxb0l.css';
import '../../css/l/lg81p4bvx.css';
import '../../css/y/yux411b5y.css';
import '../../css/m/mu3a6e4lm.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="oykw2nbed"/><path transform="translate(-.664 -.664)scale(1.083)" class="bpfbo_baa"/><path transform="translate(-.664 -.664)scale(1.083)" class="en45kxb0l"/><path transform="translate(-.664 -.664)scale(1.083)" class="lg81p4bvx"/><path transform="translate(-.664 -.664)scale(1.083)" class="yux411b5y"/><path transform="translate(-.664 -.664)scale(1.083)" class="mu3a6e4lm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:chart-scatter"} {...others} />);
}

export default Component;
