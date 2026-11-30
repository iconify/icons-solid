import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m7d84l0-m.css';
import '../../css/g/gybvsebjv.css';
import '../../css/z/z94ck5vsj.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="m7d84l0-m"/><path class="gybvsebjv"/><path class="z94ck5vsj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:balloon"} {...others} />);
}

export default Component;
