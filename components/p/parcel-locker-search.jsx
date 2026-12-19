import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b7n-ycbdc.css';
import '../../css/g/gieq1vblw.css';
import '../../css/c/c-bljbcuz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b7n-ycbdc"/><circle class="gieq1vblw"/><path class="c-bljbcuz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:parcel-locker-search"} {...others} />);
}

export default Component;
