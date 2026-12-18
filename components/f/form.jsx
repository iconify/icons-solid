import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jpphfbbqa.css';
import '../../css/t/tnwnmo5_r.css';
import '../../css/j/j7m-5mbby.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jpphfbbqa"/><path class="tnwnmo5_r"/><path class="j7m-5mbby"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:form"} {...others} />);
}

export default Component;
