import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k1c_accbh.css';
import '../../css/e/ejq80t7ib.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k1c_accbh"/><path class="ejq80t7ib"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:person-walk-departure"} {...others} />);
}

export default Component;
