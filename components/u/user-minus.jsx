import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o_onwfy1m.css';
import '../../css/h/h-i80mlfs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><circle class="o_onwfy1m"/><path class="h-i80mlfs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:user-minus"} {...others} />);
}

export default Component;
