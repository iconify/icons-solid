import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/p/ptwz5d_9k.css';
import '../../css/y/yap1u6v5l.css';
import '../../css/d/d-iio-uxj.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG8i4Azb6V" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ptwz5d_9k"/></mask></defs><g mask="url(#SVG8i4Azb6V)"><path class="yap1u6v5l"/></g><path class="d-iio-uxj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:planet"} {...others} />);
}

export default Component;
