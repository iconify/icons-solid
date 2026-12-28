import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yhjfelbym.css';
import '../../css/v/v363xnbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yhjfelbym"/><path class="v363xnbns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:presentation"} {...others} />);
}

export default Component;
