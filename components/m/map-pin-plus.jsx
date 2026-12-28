import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tc725ac-i.css';
import '../../css/t/tupa40kkj.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="tc725ac-i"/><path class="tupa40kkj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:map-pin-plus"} {...others} />);
}

export default Component;
