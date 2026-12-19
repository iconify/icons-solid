import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gog0avrhi.css';
import '../../css/n/nxf-2cbac.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gog0avrhi"/><path class="nxf-2cbac"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:return-label"} {...others} />);
}

export default Component;
