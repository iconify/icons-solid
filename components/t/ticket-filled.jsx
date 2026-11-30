import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vecocdbvk.css';
import '../../css/u/uqcnsbknn.css';
import '../../css/d/djumcwbwe.css';
import '../../css/g/gb_j7oqeo.css';
import '../../css/n/nl_ai7b3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGPaFBybsO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vecocdbvk"/><path class="uqcnsbknn"/><path class="djumcwbwe"/></mask><g mask="url(#SVGPaFBybsO)"><path class="gb_j7oqeo"/><path class="nl_ai7b3v"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ticket-filled"} {...others} />);
}

export default Component;
