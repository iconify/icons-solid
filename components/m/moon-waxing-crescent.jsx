import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d0zh7k-8a.css';
import '../../css/o/o84wx2bik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="d0zh7k-8a"/><path class="o84wx2bik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:moon-waxing-crescent"} {...others} />);
}

export default Component;
