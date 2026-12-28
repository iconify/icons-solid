import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sby0e-b3a.css';
import '../../css/y/y2lf4m5jf.css';
import '../../css/b/brlbjdddb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sby0e-b3a"/><path class="y2lf4m5jf"/><path class="brlbjdddb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shield-search"} {...others} />);
}

export default Component;
